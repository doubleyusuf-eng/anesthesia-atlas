VERI.sorular = VERI.sorular || {};
VERI.sorular['yb02c-1'] = {
  no: 1, kagit: 'Paper B · Intensive care', kok: 'Evaluate the following statements about the effects of alkalaemia and respiratory alkalosis.', kaynak: '[[K7 s. 2233–2235]]',
  onermeler: [
    { t: 'Alkalosis facilitates the release of oxygen from haemoglobin to the tissues.', d: false, n: 'Affinity for oxygen increases and the dissociation curve shifts to the left. [[K7 s. 2233]]' },
    { t: 'In alkalosis, more calcium can bind to plasma proteins.', d: true, n: 'As the number of anionic binding sites increases, ionised calcium may fall. [[K7 s. 2233]]' },
    { t: 'In respiratory alkalosis, pulmonary vascular resistance increases.', d: false, n: 'Bronchial smooth muscle tone increases while pulmonary vascular resistance falls. [[K7 s. 2233]]' },
    { t: 'Salicylates can stimulate respiration centrally.', d: true, n: 'Salicylates are among the drugs that can cause respiratory alkalosis through central stimulation. [[K7 s. 2234]]' },
    { t: 'The primary change in respiratory alkalosis is a rise in plasma bicarbonate.', d: false, n: 'The primary change is a fall in arterial carbon dioxide tension. [[K7 s. 2233]]' },
  ],
};
VERI.sorular['yb02c-2'] = {
  no: 2, kagit: 'Paper B · Intensive care', kok: 'Evaluate the causes and treatment of metabolic alkalosis.', kaynak: '[[K7 s. 2235–2238]]',
  onermeler: [
    { t: 'Hypokalaemia can increase renal hydrogen ion secretion.', d: true, n: 'Increased H⁺ secretion and bicarbonate reabsorption maintain the alkalosis. [[K7 s. 2236]]' },
    { t: 'In chloride-sensitive alkalosis, urinary chloride is typically above 20 mEq/L.', d: false, n: 'In chloride-sensitive alkalosis, the expected value is below 10 mEq/L. [[K7 s. 2236]]' },
    { t: 'Continuous nasogastric aspiration can cause marked alkalosis with hypokalaemia.', d: true, n: 'Loss of gastric fluid may also reduce extracellular volume. [[K7 s. 2237]]' },
    { t: 'Alkalosis due to primary mineralocorticoid excess responds to spironolactone.', d: true, n: 'Spironolactone antagonises the action of aldosterone. [[K7 s. 2238]]' },
    { t: 'Citrate given in massive transfusion can be converted to bicarbonate in the liver.', d: true, n: 'This conversion of organic anions given with blood products can contribute to alkalosis. [[K7 s. 2237]]' },
  ],
};
VERI.sorular['yb02c-3'] = {
  no: 3, kagit: 'Paper B · Intensive care', kok: 'Assess the blood gas sample and interpret the compensatory response.', kaynak: '[[K7 s. 2239–2241]]',
  onermeler: [
    { t: 'In routine blood gas analysis, bicarbonate is measured directly.', d: false, n: 'Bicarbonate is calculated from pH and PaCO₂ using the Henderson–Hasselbalch equation. [[K7 s. 2240]]' },
    { t: 'Venous oxygen tension indicates how well the lungs oxygenate the blood.', d: false, n: 'Venous oxygen tension reflects tissue oxygen extraction. [[K7 s. 2240]]' },
    { t: 'A mixed disorder is likely when PaCO₂ and bicarbonate change in opposite directions.', d: true, n: 'In compensation for a simple disorder, the two values change in the same direction. [[K7 s. 2239]]' },
    { t: 'Excess heparin can lower PaCO₂ by diluting the sample.', d: true, n: 'The fall in PaCO₂ is proportional to the percentage dilution. [[K7 s. 2241]]' },
    { t: 'In the alpha-stat approach, the measurement at 37 °C is used regardless of the patient\'s temperature.', d: true, n: 'In the alpha-stat approach, measured values are not recalculated for the patient\'s temperature. [[K7 s. 2241]]' },
  ],
};

(function () {
  const nav = [
    ['etki','Respiratory alkalosis'], ['klorur','Metabolic alkalosis'], ['tani','Interpreting blood gas results'],
    ['ornek','Measurement and sample'], ['olgu','Mixed disorder'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
  ];
  const sekil = (ad, baslik, cap) => `<div class="viz"><div class="viz-head"><b>${baslik}</b></div><div data-viz="yb02c_${ad}"></div><p class="viz-cap">${cap}</p></div>`;
  SAYFALAR['dersler/yogun/02c'] = {
    grup: 'dersler', eyebrow: 'Intensive care · Chapter 2 · Lesson 02c',
    baslik: 'Alkalosis, diagnosis of acid–base disorders and blood gas measurement',
    lede: 'How do you recognise severe lactic acidosis when the arterial pH is high? Assess the expected bicarbonate, anion gap and perfusion together in the serial blood gases of an infant with coarctation. [[K7 s. 2241–2244]]',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id,ad]) => `<button type="button" data-scroll="yb02c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb02c-etki"><h2>What changes in respiratory alkalosis?</h2>
<p class="intro">Respiratory alkalosis starts with a fall in PaCO₂. [[K7 s. 2233]] Alveolar ventilation is often excessive relative to the body's CO₂ production. [[K7 s. 2233]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Target of alkalaemia</th><th>Change</th></tr></thead><tbody>
<tr><th>Haemoglobin</th><td>O₂ affinity increases and the dissociation curve shifts to the left. [[K7 s. 2233]]</td></tr>
<tr><th>Plasma proteins</th><td>Ca²⁺ binding increases and ionised calcium may fall. [[K7 s. 2233]]</td></tr>
<tr><th>Cerebral circulation</th><td>Blood flow falls in respiratory alkalosis. [[K7 s. 2238]]</td></tr>
</tbody></table></div>
${sekil('etki','In which direction do H⁺ and K⁺ cross the cell membrane in alkalosis?','In alkalosis, H⁺ leaves the cell while extracellular K⁺ enters it. [[K7 s. 2233]]')}
<p>Compare the leftward shift of the oxygen dissociation curve with the curve in the <a href="#/dersler/fizyoloji/08">Oxygen transport</a> lesson. [[K7 s. 2233]]</p>
<ul><li><b>Potassium.</b> As H⁺ leaves the cell, extracellular K⁺ enters and hypokalaemia may develop. [[K7 s. 2233]]</li>
<li><b>Calcium.</b> The number of negatively charged sites on plasma proteins that can bind Ca²⁺ increases. [[K7 s. 2233]] The fall in ionised calcium can depress the circulation and increase neuromuscular excitability. [[K7 s. 2233]]</li>
<li><b>Brain and lung.</b> Respiratory alkalosis reduces cerebral blood flow. [[K7 s. 2233]] Bronchial smooth muscle tone increases, causing bronchoconstriction, while pulmonary vascular resistance falls. [[K7 s. 2233]]</li></ul>
<h3>Where does the respiratory drive come from?</h3>
<div class="cols"><div class="card"><h4>Central stimulation</h4><p>Pain, anxiety, ischaemia, stroke, tumour, infection and fever are central causes. [[K7 s. 2234]] Also ask about salicylates, progesterone in pregnancy and analeptics such as doxapram. [[K7 s. 2234]]</p></div>
<div class="card"><h4>Peripheral stimulation</h4><p>Hypoxaemia, high altitude and severe anaemia belong to this group. [[K7 s. 2234]] Lung-related causes include congestive heart failure, non-cardiogenic pulmonary oedema, asthma and pulmonary embolism. [[K7 s. 2234]]</p></div>
<div class="card"><h4>Other causes</h4><p>The book classifies sepsis and metabolic encephalopathies among those with an unknown mechanism. [[K7 s. 2234]] Excessive ventilation on a ventilator is an iatrogenic cause. [[K7 s. 2234]]</p></div></div>
<p>In respiratory alkalosis, each 10 mmHg fall in PaCO₂ below 40 mmHg is generally accompanied by a 2–5 mEq/L decrease in plasma HCO₃⁻. [[K7 s. 2233]] Because the response is variable, acute and chronic respiratory alkalosis are not always distinguished. [[K7 s. 2233]]</p>
<p><b>During anaesthesia,</b> if hypotension is also present, the marked fall in cerebral blood flow can lead to ischaemia. [[K7 s. 2238]] Alkalaemia together with hypokalaemia can trigger severe arrhythmias. [[K7 s. 2238]] Reports on how the effect of neuromuscular blockers changes are inconsistent. [[K7 s. 2238]]</p>
<p>Direct treatment at the process causing the respiratory alkalosis. [[K7 s. 2235]] According to the book, when arterial pH is &gt;7.60, intravenous hydrochloric acid, arginine chloride or ammonium chloride may be needed. [[K7 s. 2235]]</p></section>
<section class="wrap blk ders-sec" id="yb02c-klorur"><h2>What does urinary chloride tell us in metabolic alkalosis?</h2>
<p class="intro">The primary change is a rise in plasma HCO₃⁻ concentration. [[K7 s. 2235]] In most cases there is either loss of NaCl and extracellular fluid or increased mineralocorticoid activity. [[K7 s. 2235]]</p>
${sekil('klorur','Reabsorption and secretion in the tubule','With volume depletion, urinary chloride is typically below 10 mEq/L; with mineralocorticoid excess, it is above 20 mEq/L. [[K7 s. 2236–2237]]')}
<h3>Chloride-sensitive alkalosis</h3>
<p>When extracellular volume falls, the tubules increase Na⁺ reabsorption. [[K7 s. 2236]] If there is too little Cl⁻ to accompany the sodium, H⁺ secretion increases to maintain electrical balance, and bicarbonate that could have been excreted in the urine is reabsorbed. [[K7 s. 2236]] Thus the kidney preserves volume while the alkalosis persists. [[K7 s. 2236]]</p>
<p>K⁺ secretion can also maintain electrical balance. [[K7 s. 2236]] The hypokalaemia that develops with increasing potassium loss further increases H⁺ secretion and HCO₃⁻ reabsorption. [[K7 s. 2236]] Severe hypokalaemia can itself cause alkalosis. [[K7 s. 2236]]</p>
<ul><li><b>Kidney.</b> The most common cause is diuretic use. [[K7 s. 2236]] Furosemide, etacrynic acid and thiazides increase Na⁺, Cl⁻ and K⁺ excretion. [[K7 s. 2236]] The result is NaCl loss, hypokalaemia and usually mild metabolic alkalosis. [[K7 s. 2236]]</li>
<li><b>After hypercapnia.</b> If PaCO₂ is rapidly brought to normal before the bicarbonate raised in chronic respiratory acidosis has fallen, metabolic alkalosis appears. [[K7 s. 2237]]</li>
<li><b>Chloride intake.</b> In an infant fed a chloride-free formula containing sodium, sodium reabsorption is accompanied by H⁺ or K⁺ secretion, and alkalosis develops easily. [[K7 s. 2237]]</li>
<li><b>Gastrointestinal tract.</b> Vomiting and continuous nasogastric aspiration can cause marked metabolic alkalosis, volume depletion and hypokalaemia. [[K7 s. 2236–2237]] Gastric fluid contains H⁺ 25–100, Na⁺ 40–160, K⁺ about 15 and Cl⁻ about 200 mEq/L. [[K7 s. 2237]] Diarrhoea with chloride loss and villous adenoma are also causes of chloride-sensitive alkalosis. [[K7 s. 2235]]</li>
<li><b>Sweat.</b> In cystic fibrosis, chloride lost in sweat can cause chloride-sensitive alkalosis. [[K7 s. 2235]]</li></ul>
<h3>Chloride-resistant alkalosis</h3>
<p>When mineralocorticoid activity is inappropriately increased, sodium is retained and extracellular fluid volume expands. [[K7 s. 2237]] The H⁺ and K⁺ secretion that balances the increased sodium reabsorption leads to alkalosis and hypokalaemia. [[K7 s. 2237]] In this setting, alkalosis can develop even in the absence of volume depletion, and urinary chloride is usually above 20 mEq/L. [[K7 s. 2237]]</p>
<p>This group includes primary hyperaldosteronism, secondary hyperaldosteronism in oedematous diseases, Cushing's syndrome, liquorice consumption and Bartter's syndrome. [[K7 s. 2235–2236]] Severe hypokalaemia is also among the resistant causes. [[K7 s. 2236]]</p>
<h3>Other metabolic causes</h3>
<ul><li>If the kidney can excrete bicarbonate, metabolic alkalosis is uncommon even when high-dose NaHCO₃ is given. [[K7 s. 2237]] In renal failure, alkali therapy or the use of a cation-exchange resin together with an antacid may be the cause. [[K7 s. 2236]]</li>
<li>When large amounts of blood products or some colloids containing plasma protein are given, citrate, lactate and acetate are converted to bicarbonate in the liver. [[K7 s. 2237]] Massive transfusion and acetate-containing colloids should therefore be sought in the history. [[K7 s. 2236–2237]]</li>
<li>High-dose sodium penicillins, especially carbenicillin, act as non-reabsorbable anions in the tubule. [[K7 s. 2237]] H⁺ or K⁺ secretion may increase as sodium is reabsorbed. [[K7 s. 2237]]</li>
<li>Among non-parathyroid causes of hypercalcaemia, milk-alkali syndrome and bone metastases frequently coexist with metabolic alkalosis. [[K7 s. 2237]] Glucose feeding after starvation is also in the differential diagnosis. [[K7 s. 2236]]</li></ul>
<h3>Tailor treatment to the cause</h3>
<ul><li>For lasting correction, treat the underlying disorder. [[K7 s. 2238]] In controlled ventilation, if a respiratory component also contributes to the alkalaemia, reduce minute ventilation to bring PaCO₂ to normal. [[K7 s. 2238]]</li>
<li>In the chloride-sensitive type, intravenous NaCl and KCl are preferred. [[K7 s. 2238]] An H₂ receptor blocker is useful when gastric fluid loss is excessive. [[K7 s. 2238]] Acetazolamide may be useful in the oedematous patient. [[K7 s. 2238]]</li>
<li>In primary mineralocorticoid excess, the aldosterone antagonist spironolactone is effective. [[K7 s. 2238]]</li>
<li>If arterial pH is &gt;7.60, the book recommends considering intravenous hydrochloric acid (0.1 mol/L), ammonium chloride (0.1 mol/L), arginine hydrochloride or haemodialysis. [[K7 s. 2238]]</li></ul></section>
<section class="wrap blk ders-sec" id="yb02c-tani"><h2>How do you look for a second disorder in the blood gas?</h2>
<p class="intro">After establishing a preliminary diagnosis from the pH, compare the direction and magnitude of the PaCO₂ and HCO₃⁻ changes. [[K7 s. 2238–2239]]</p>
${sekil('tani','From preliminary diagnosis to mixed disorder','A deviation from the expected compensation in either direction indicates a mixed disorder. [[K7 s. 2239]]')}
<ol><li>Look at the arterial pH and determine whether acidaemia or alkalaemia is present. [[K7 s. 2238]]</li>
<li>In which direction has PaCO₂ changed? If this explains the direction of the pH change, recognise the respiratory component. [[K7 s. 2238]]</li>
<li>If the PaCO₂ change does not explain the pH, check whether the HCO₃⁻ change indicates a metabolic component. [[K7 s. 2239]]</li>
<li>From these findings, make a preliminary diagnosis of the primary disorder. [[K7 s. 2239]]</li>
<li>pH depends on the ratio of the two variables, and in the compensatory response to a simple disorder, PaCO₂ and HCO₃⁻ change in the same direction. [[K7 s. 2239]] If one rises while the other falls, this indicates a mixed disorder. [[K7 s. 2239]]</li>
<li>If the direction is appropriate, compare with the expected change below. [[K7 s. 2239]] If the response is smaller or greater than required, a second primary process is present. [[K7 s. 2239]]</li>
<li>When you identify metabolic acidosis, calculate the plasma anion gap. [[K7 s. 2239]]</li>
<li>When you identify metabolic alkalosis, measure the urinary chloride concentration. [[K7 s. 2239]]</li></ol>
<h3>How much compensation is expected?</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Primary change</th><th>Expected response</th></tr></thead><tbody>
<tr><th>Respiratory acidosis</th><td>For each 10 mmHg rise in PaCO₂, HCO₃⁻ rises by 1 mEq/L in the acute state and 4 mEq/L in the chronic state. [[K7 s. 2239]]</td></tr>
<tr><th>Respiratory alkalosis</th><td>For each 10 mmHg fall in PaCO₂, HCO₃⁻ falls by 2 mEq/L in the acute state and 4 mEq/L in the chronic state. [[K7 s. 2239]]</td></tr>
<tr><th>Metabolic acidosis</th><td>For each 1 mEq/L fall in HCO₃⁻, PaCO₂ falls by about 1.2 mmHg. [[K7 s. 2239]]</td></tr>
<tr><th>Metabolic alkalosis</th><td>For each 1 mEq/L rise in HCO₃⁻, PaCO₂ rises by about 0.7 mmHg. [[K7 s. 2239]]</td></tr>
</tbody></table></div>
<h3>Change the PaCO₂ and find the expected bicarbonate</h3>
<p>Taking the baseline PaCO₂ as 40 mmHg and HCO₃⁻ as 24 mEq/L, examine the response to respiratory alkalosis alone. [[K7 s. 2239]][[K7 s. 2242]] First select the acute response, then select the chronic response at the same PaCO₂. [[K7 s. 2239]]</p>
${sekil('beklenen','Expected HCO₃⁻ in respiratory alkalosis','The model uses the coefficients in the compensation table for the acute and chronic responses. [[K7 s. 2239]]')}
<details><summary>How do you compare the model with the first case sample?</summary><p>In the first sample, PaCO₂ is 11 mmHg. [[K7 s. 2241]] In its first calculation the book rounds the fall from 40 mmHg to about 30 mmHg. [[K7 s. 2242]] The calculation in the slider, however, uses the pressure difference you select directly. [[K7 s. 2239]][[K7 s. 2242]] By either calculation, the expected bicarbonate for acute respiratory alkalosis is well above the infant's 7.7 mEq/L. [[K7 s. 2242]]</p>
<p>In respiratory alkalosis, some fall in bicarbonate is expected. [[K7 s. 2233]] In this example, the finding that points to a second primary disorder is that the fall exceeds the expected amount. [[K7 s. 2239]][[K7 s. 2242]] The 4 mEq/L used for the chronic option is the table value; the book also states that the response is generally in the range 2–5 mEq/L. [[K7 s. 2233]][[K7 s. 2239]]</p></details>
<p><b>Quick estimate.</b> In the less precise alternative method, compare the primary change directly with the change in pH. [[K7 s. 2240]] In a respiratory disorder, for each 10 mmHg change in PaCO₂, pH changes by about 0.08 in the opposite direction. [[K7 s. 2240]] In a metabolic disorder, for each 6 mEq/L change in bicarbonate, pH changes by about 0.1 in the same direction. [[K7 s. 2240]]</p>
<p>If the pH change is above or below this estimate, a mixed disorder is likely. [[K7 s. 2240]] To review the basic mechanisms, you can move on to the <a href="#/dersler/fizyoloji/70">Acid–base balance</a> and <a href="#/dersler/fizyoloji/ek70">Acid–base compensation</a> lessons.</p></section>
<section class="wrap blk ders-sec" id="yb02c-ornek"><h2>Which sample does the blood gas result reflect?</h2>
<p class="intro">Arterial, venous and capillary samples have different meanings. [[K7 s. 2240]] When interpreting the result, consider where and how the sample was taken. [[K7 s. 2240–2241]]</p>
${sekil('ornek','Inspect the sample in the blood gas syringe','Air bubbles are removed from the heparin-coated syringe and the tip is sealed. [[K7 s. 2240]]')}
<div class="cols"><div class="card"><h3>Directly measured</h3><p>Routine analysis measures arterial oxygen tension (PaO₂), arterial carbon dioxide tension (PaCO₂) and pH. [[K7 s. 2240]] The CO-oximeter measures haemoglobin concentration and the percentage oxygen saturation of haemoglobin. [[K7 s. 2240]]</p></div>
<div class="card"><h3>Calculated</h3><p>The HCO₃⁻ in the report is derived from the Henderson–Hasselbalch equation, and base excess from the Siggaard–Andersen nomogram. [[K7 s. 2240]] Total CO₂ measured with the electrolytes includes plasma bicarbonate plus CO₂ dissolved in plasma. [[K7 s. 2242]]</p></div></div>
<h3>Source of the sample</h3>
<ul><li><b>Artery.</b> This is the sample most commonly used in clinical practice. [[K7 s. 2240]]</li>
<li><b>Vein.</b> Venous PO₂ is normally about 40 mmHg and, because it reflects tissue oxygen extraction, is not suitable for assessing lung function. [[K7 s. 2240]] Venous PCO₂ is generally 4–6 mmHg higher than the arterial value, and venous pH is about 0.05 lower. [[K7 s. 2240]] Bearing these limitations in mind, venous blood is often useful for assessing acid–base status. [[K7 s. 2240]]</li>
<li><b>Capillary.</b> Because capillary blood contains a mixture of arterial and venous blood, capillary measurements reflect both sources. [[K7 s. 2240]]</li></ul>
<p><b>Preserving the sample.</b> The book describes placing the sample on ice after the bubbles are removed and the syringe is sealed, and analysing it as soon as possible. [[K7 s. 2240]] The aim is to limit gas consumption by the blood cells and escape of gases to the atmosphere. [[K7 s. 2240]] Although heparin is a strong acid, an excess usually lowers pH very little. [[K7 s. 2240–2241]] PaCO₂ falls in proportion to the percentage dilution, while the effect on PaO₂ is variable. [[K7 s. 2241]]</p>
<h3>How should we read the measurement in hypothermia?</h3>
<p>As temperature falls, the solubility of gases increases. [[K7 s. 2241]] Even when the total gas content is constant, PaCO₂ and PaO₂ fall in hypothermia because the partial pressure in solution falls. [[K7 s. 2241]] While the bicarbonate concentration does not change appreciably, dissociation of water decreases, H⁺ falls and pH rises. [[K7 s. 2241]]</p>
<p>Analysis is performed at 37 °C. [[K7 s. 2241]] Because normal values at other temperatures are not known, correcting the result to the patient's temperature is controversial. [[K7 s. 2241]] Many clinicians use the result measured at 37 °C directly, the <b>alpha-stat</b> approach. [[K7 s. 2241]] For its use during bypass, see the <a href="#/dersler/klinik/04a">Cardiopulmonary bypass and hypothermia</a> lesson.</p></section>
<section class="wrap blk ders-sec" id="yb02c-olgu"><h2>Case · Why did perfusion not improve while the pH rose?</h2>
<p class="intro">A one-month-old boy who has undergone anoplasty for an anorectal malformation is found to have congestive heart failure due to coarctation of the aorta. [[K7 s. 2241]]</p>
${sekil('olgu','Follow the dominant disorder across three samples','In the first sample, despite alkalaemia, bicarbonate is far lower than expected. [[K7 s. 2241–2242]]')}
<div class="card"><h3>Admission to intensive care</h3><p>The infant has tachypnoea, reduced urine output, poor peripheral perfusion, hepatomegaly and cardiomegaly. [[K7 s. 2241]] The infant is intubated and placed on pressure-support ventilation. [[K7 s. 2241]]</p></div>
<h3>Serial measurements</h3>
<div class="tbl-wrap"><table class="tbl yb02c-olcut"><thead><tr><th>Measurement</th><th>First sample [[K7 s. 2241–2242]]</th><th>After diuresis [[K7 s. 2243–2244]]</th><th>Within 24 hours [[K7 s. 2244]]</th></tr></thead><tbody>
<tr><th>FiO₂</th><td>1.0</td><td>0.5</td><td>—</td></tr>
<tr><th>pH</th><td>7.47</td><td>7.52</td><td>7.51</td></tr>
<tr><th>PaCO₂ (mmHg)</th><td>11</td><td>23</td><td>35</td></tr>
<tr><th>PaO₂ (mmHg)</th><td>209</td><td>136</td><td>124</td></tr>
<tr><th>HCO₃⁻ (mEq/L)</th><td>7.7</td><td>18</td><td>26.8</td></tr>
<tr><th>Base deficit / excess (mEq/L)</th><td>−14.6</td><td>−3.0</td><td>+5.0</td></tr>
<tr><th>Hb (g/dL)</th><td>9.5</td><td>10.3</td><td>15</td></tr>
<tr><th>Na⁺ (mEq/L)</th><td>135</td><td>137</td><td>136</td></tr>
<tr><th>Cl⁻ (mEq/L)</th><td>95</td><td>92</td><td>91</td></tr>
<tr><th>K⁺ (mEq/L)</th><td>5.5</td><td>3.9</td><td>3.2</td></tr>
<tr><th>Total CO₂ (mEq/L)</th><td>8</td><td>18.5</td><td>27</td></tr>
<tr><th>Lactate (mEq/L)</th><td>14.4</td><td>13.2</td><td>2.7</td></tr>
</tbody></table></div>
<p><b>First sample.</b> Because the pH is above 7.45 and PaCO₂ is below 40 mmHg, there is a respiratory component to the alkalaemia. [[K7 s. 2241–2242]] If the fall in PaCO₂ is taken as about 30 mmHg, the expected HCO₃⁻ in the acute response is 24 − 3 × 2 = 18 mEq/L. [[K7 s. 2242]] The calculated 7.7 mEq/L is about 10 mEq/L below this, and the difference roughly reflects the contribution of metabolic acidosis. [[K7 s. 2242]]</p>
<p>The anion gap is 135 − (95 + 8) = 32 mEq/L and lactate is 14.4 mEq/L. [[K7 s. 2242]] Poor perfusion explains the lactic acidosis, and heart failure, probably triggered by the fluid load, explains the tachypnoea and respiratory alkalosis. [[K7 s. 2241–2243]] Treatment was directed at the heart failure, with diuresis and an inotrope. [[K7 s. 2243]]</p>
<p><b>After diuresis.</b> The tachypnoea eases while perfusion is still poor. [[K7 s. 2243]] Haemoglobin has risen slightly, potassium has fallen and the base deficit has decreased. [[K7 s. 2243]] With the respiratory alkalosis continuing, the expected bicarbonate is 20.6 mEq/L and the value found is 18 mEq/L. [[K7 s. 2243]] The difference is close to the base deficit and supports a coexisting metabolic acidosis. [[K7 s. 2243]]</p>
<aside class="note plain"><b>Atlas note</b><p>In the equation for the second sample, the book writes "40 − 10". [[K7 s. 2243]] With the PaCO₂ in that sample, the correct calculation is 24 − (40 − 23) × 2/10 = 20.6 mEq/L. [[K7 s. 2243]]</p></aside>
<p>The anion gap is 137 − (92 + 18) = 27 mEq/L, and lactate is still 13.2 mEq/L. [[K7 s. 2243–2244]] With perfusion and lactate changing so little, the improvement in the base deficit suggests a new process masking the severity of the acidosis. [[K7 s. 2243–2244]] The likely third disorder is chloride-sensitive metabolic alkalosis developing with hypovolaemia due to excessive diuresis, and its magnitude is close to that of the metabolic acidosis. [[K7 s. 2244]]</p>
<details><summary>Why is the rise in bicarbonate in the second sample misleading?</summary><p>Because PaCO₂ rises from 11 mmHg at the first measurement to 23 mmHg after diuresis, the bicarbonate expected from the respiratory process alone also rises. [[K7 s. 2241–2243]] When interpreting the second measurement, make the comparison against this new expectation. [[K7 s. 2243]]</p><p>The base deficit in the second sample reflects the net result when metabolic acidosis and a probable metabolic alkalosis are present together. [[K7 s. 2243–2244]] The two metabolic effects being close to each other explains the importance of the raised lactate and the poor perfusion that persists clinically. [[K7 s. 2243–2244]]</p></details>
<p><b>Follow-up.</b> All three disorders began to improve within 24 hours of transfusion of red cells suspended in saline. [[K7 s. 2244]] Once the respiratory alkalosis and metabolic acidosis resolved, the metabolic alkalosis remained prominent. [[K7 s. 2244]] With careful intravenous KCl replacement and a small amount of saline, the metabolic alkalosis was fully corrected, after which the coarctation was repaired surgically. [[K7 s. 2244]]</p></section>
<section class="wrap blk ders-sec" id="yb02c-p1"><h2>Part I · Multiple true–false</h2><p>Evaluate each statement independently.</p>
<div data-viz="mtf" data-q="yb02c-1"></div><div data-viz="mtf" data-q="yb02c-2"></div><div data-viz="mtf" data-q="yb02c-3"></div></section>
<section class="wrap blk ders-sec" id="yb02c-p2"><h2>Part II · SOE 4 · Intensive care and resuscitation</h2>
<div class="card soe-soru"><p>In an infant with coarctation, tachypnoea eases after diuresis, but peripheral perfusion is still poor. [[K7 s. 2243]] With a pH of 7.52 and a base deficit of −3.0 mEq/L, how would you explain to the team which process they might be overlooking? [[K7 s. 2243–2244]]</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>Recognise the alkalaemia and relate the PaCO₂ of 23 mmHg to the continuing respiratory alkalosis. [[K7 s. 2243]]</li>
<li>Calculate the expected HCO₃⁻ as 20.6 mEq/L and compare it with the 18 mEq/L found. [[K7 s. 2243]]</li>
<li>Combine the anion gap remaining at 27 mEq/L and lactate at 13.2 mEq/L with the perfusion findings. [[K7 s. 2243–2244]]</li>
<li>Explain the smaller base deficit, while lactic acidosis persists, by a metabolic alkalosis that may have arisen with diuresis. [[K7 s. 2243–2244]]</li>
<li>Explain that in this case lactate fell to 2.7 mEq/L after red cells in saline were given, and the remaining metabolic alkalosis resolved when KCl and a small amount of saline were given. [[K7 s. 2244]]</li></ol>
<div class="note"><b>Draw / Explain</b><p>For the first two samples, write the expected and reported bicarbonate values side by side. [[K7 s. 2242–2243]] Add lactate and anion gap beside them, and show which process is masked when pH is followed alone. [[K7 s. 2242–2244]]</p></div>
<h3>Possible follow-up questions</h3><ul><li>Which type of metabolic alkalosis does urinary chloride help to distinguish?</li><li>Why does venous PO₂ not reflect arterial oxygenation?</li><li>How does excess heparin affect the measured PaCO₂?</li></ul></section>
<section class="wrap blk ders-sec" id="yb02c-ozet"><h2>Summary</h2><ul class="ozet">
<li>In respiratory alkalosis, the primary change is a fall in PaCO₂, and cerebral ischaemia may develop if hypotension is present. [[K7 s. 2233]][[K7 s. 2238]]</li>
<li>Urinary chloride is generally &lt;10 mEq/L with volume and chloride loss, and generally &gt;20 mEq/L with increased mineralocorticoid activity. [[K7 s. 2236–2237]]</li>
<li>Even when PaCO₂ and HCO₃⁻ change in the same direction, check the magnitude of compensation. [[K7 s. 2239]]</li>
<li>Use the anion gap in metabolic acidosis and urinary chloride in metabolic alkalosis to guide further diagnosis. [[K7 s. 2239]]</li>
<li>In routine blood gas analysis, pH, PaCO₂ and PaO₂ are measured and bicarbonate is calculated. [[K7 s. 2240]]</li>
<li>In the coarctation case, the decrease in base deficit while lactate and anion gap stayed high suggested a third process. [[K7 s. 2243–2244]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="02c"></div>
<nav class="ders-gec"><a href="#/dersler/yogun/02b">← Acidaemia: respiratory and metabolic acidosis</a><a href="#/dersler/yogun/03">Next: Nutrition in the perioperative period and intensive care →</a></nav></section>`,
  };
})();
