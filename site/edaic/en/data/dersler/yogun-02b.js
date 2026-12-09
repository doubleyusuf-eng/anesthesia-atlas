VERI.sorular = VERI.sorular || {};
VERI.sorular['yb02b-1'] = {
  no: 1, kok: 'Hypercapnia and organ response', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2221–2225]]',
  onermeler: [
    { t: 'In severe acidaemia the threshold for ventricular fibrillation rises.', d: false, n: 'The fibrillation threshold of the heart falls. [[K7 s. 2221]]' },
    { t: 'Haemoglobin participates in buffering in acute hypercapnia.', d: true, n: 'In the first hours, when the kidney’s contribution is limited, haemoglobin buffers H⁺. [[K7 s. 2223]]' },
    { t: 'Renal compensation reaches its maximum within the first 6 hours.', d: false, n: 'The maximal response may take 3–5 days to develop. [[K7 s. 2223]]' },
    { t: 'CO₂ narcosis is an indication for mechanical ventilation.', d: true, n: 'CO₂ narcosis, severe acidosis and respiratory muscle fatigue may require ventilatory support. [[K7 s. 2224]]' },
    { t: 'In patients with chronic hypercapnia who develop acute respiratory failure, the target PaCO₂ is 40 mmHg for every patient.', d: false, n: 'The target is the patient’s usual PaCO₂. [[K7 s. 2224–2225]]' },
  ],
};
VERI.sorular['yb02b-2'] = {
  no: 2, kok: 'What clue does the anion gap give?', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2227–2230]]',
  onermeler: [
    { t: 'Hypoalbuminaemia can reduce the plasma anion gap.', d: true, n: 'Albumin is the main component of the unmeasured anions; each 1 g/dL fall reduces the gap by 2.5 mEq/L. [[K7 s. 2227]]' },
    { t: 'Glycolic acid is mainly responsible for the acidosis in ethylene glycol poisoning.', d: true, n: 'Glycolic acid may contribute to acidosis, while oxalic acid, a downstream metabolite, may contribute to tubular injury. [[K7 s. 2229]]' },
    { t: 'In short bowel syndrome, routine lactate measurement detects D-lactate.', d: false, n: 'D-lactate is the isomer that the routine test does not measure. [[K7 s. 2228]]' },
    { t: 'The basic defect of type 2 renal tubular acidosis is in distal H⁺ secretion.', d: false, n: 'In type 2, bicarbonate reabsorption in the proximal tubule is impaired. [[K7 s. 2230]]' },
    { t: 'In metabolic acidosis, a urine anion gap that becomes negative is consistent with increased ammonium excretion.', d: true, n: 'When Cl⁻ excretion increases together with NH₄⁺, the calculated difference becomes negative. [[K7 s. 2229]]' },
  ],
};
VERI.sorular['yb02b-3'] = {
  no: 3, kok: 'Cause-directed treatment and re-measurement', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2231–2233]]',
  onermeler: [
    { t: 'In low-flow states, routine high-dose bicarbonate is recommended without laboratory monitoring.', d: false, n: 'The book does not recommend this: if CO₂ elimination is impaired, paradoxical intracellular acidosis may develop. [[K7 s. 2231]]' },
    { t: 'In diabetic ketoacidosis, the fluid deficit caused by osmotic diuresis is replaced first.', d: true, n: 'Water loss caused by hyperglycaemia is the first target of treatment. [[K7 s. 2232]]' },
    { t: 'In lactic acidosis, the first targets are oxygenation and tissue perfusion.', d: true, n: 'Treatment is directed first at restoring oxygenation and perfusion of the tissue. [[K7 s. 2232]]' },
    { t: 'After half of the calculated 210 mEq of bicarbonate has been given, blood gas analysis is repeated.', d: true, n: 'In the book’s example, the first infusion is limited to 105 mEq. [[K7 s. 2232]]' },
    { t: 'In a hyperkalaemic acidotic patient, suxamethonium is usually avoided.', d: true, n: 'Suxamethonium may raise plasma potassium further. [[K7 s. 2233]]' },
  ],
};

(function () {
  const nav = [
    ['etki','Organ effects'], ['solunum','Hypercapnia'], ['ventilasyon','Ventilation target'],
    ['acik','Plasma anion gap'], ['yuksek','High gap'], ['normal','Normal gap'],
    ['tedavi','Metabolic treatment'], ['doz','Volume of distribution'], ['anestezi','Anaesthesia'],
    ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
  ];
  const sekil = (id, baslik, aciklama) => `<div class="viz"><div class="viz-head"><b>${baslik}</b></div><div data-viz="yb02b_${id}"></div><p class="viz-cap">${aciklama}</p></div>`;
  SAYFALAR['dersler/yogun/02b'] = {
    grup: 'dersler', eyebrow: 'Intensive care · Chapter 2 · Lesson 02b', baslik: 'Acidaemia: respiratory and metabolic acidosis',
    lede: 'When arterial pH falls, which variable must you explain first? Read PaCO₂, bicarbonate and the anion gap together to choose the ventilation target and the first step of treatment.',
    html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${nav.map(([id, ad], i) => `<button type="button" data-scroll="yb02b-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb02b-etki"><h2>When pH falls, which organ response predominates?</h2>
<p class="intro">The overall effect of acidaemia is determined by the balance of two opposing effects: the direct action of the H⁺ ion on tissues and sympathoadrenal activation. [[K7 s. 2220–2221]]</p>
<ul><li><b>Circulation.</b> When pH falls below 7.20, myocardial contractility and peripheral vascular resistance decrease, and hypotension may progressively deepen. [[K7 s. 2221]] Although the oxyhaemoglobin dissociation curve shifts to the right, tissues may remain hypoxic in severe acidosis. [[K7 s. 2221]]</li>
<li><b>Rhythm and vasopressor response.</b> The response of both the myocardium and vascular smooth muscle to endogenous and exogenous catecholamines is reduced, and the threshold for ventricular fibrillation falls. [[K7 s. 2221]]</li>
<li><b>Potassium.</b> As extracellular H⁺ enters cells, K⁺ moves out and life-threatening hyperkalaemia may develop. [[K7 s. 2221]] In the book’s approximate relationship, each 0.10-unit fall in pH corresponds to a 0.6 mEq/L rise in plasma K⁺. [[K7 s. 2221]]</li>
<li><b>Consciousness.</b> CO₂ crosses the blood–brain barrier easily, whereas H⁺ crosses it poorly. [[K7 s. 2221]] For this reason, central nervous system depression is more marked in respiratory acidosis and is called CO₂ narcosis. [[K7 s. 2221]]</li></ul>
${sekil('etki','How much does a fall in pH raise plasma potassium?','In severe acidaemia, direct muscle depression can impair the circulation. [[K7 s. 2221]]')}
<p>The H⁺ ion has a high charge density, and the electric field it creates can alter the strength of hydrogen bonds in physiological molecules. [[K7 s. 2220]] Biochemical reactions are sensitive to this change, and the H⁺ concentration is held within a narrow range of 36–43 nmol/L. [[K7 s. 2220]]</p>
</section>

<section class="wrap blk ders-sec" id="yb02b-solunum"><h2>Is the hypercapnia new or chronic?</h2>
<p class="intro">In respiratory acidosis the first change is a rise in arterial PaCO₂, and the size of the bicarbonate response depends on how long this rise has lasted. [[K7 s. 2221–2223]]</p>
${sekil('komp','Two different bicarbonate responses to the same rise in PaCO₂','The curves show the approximate rise in plasma bicarbonate for a PaCO₂ above 40 mmHg. [[K7 s. 2223]]')}
<p>As CO₂ accumulates, the equilibrium CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻ shifts to the right, H⁺ increases and arterial pH falls. [[K7 s. 2221]] Initially the bicarbonate concentration changes very little. [[K7 s. 2221]] <a href="#/dersler/fizyoloji/70">Acid–base physiology</a> · <a href="#/dersler/yogun/02a">Buffers and compensation</a></p>
<ul><li><b>Acute rise (6–12 hours).</b> The buffering load is carried mainly by haemoglobin and by ion exchange in intracellular fluid and bone. [[K7 s. 2223]] In exchange for extracellular H⁺, Na⁺ and K⁺ leave these stores, and the kidney’s capacity to retain additional bicarbonate is still limited. [[K7 s. 2223]] For each 10 mmHg rise in PaCO₂ above 40 mmHg, HCO₃⁻ rises by about 1 mEq/L. [[K7 s. 2223]]</li>
<li><b>Sustained hypercapnia.</b> Renal compensation becomes evident after 12–24 hours and may take 3–5 days to reach its maximum. [[K7 s. 2223]] In the chronic state, the same 10 mmHg rise corresponds to an increase of about 4 mEq/L in bicarbonate. [[K7 s. 2223]]</li></ul>
<details><summary>Read the curve: why do the two points separate when PaCO₂ reaches 50 mmHg?</summary><p>The rise from 40 mmHg to 50 mmHg is the same CO₂ increase in both cases. [[K7 s. 2223]] However, in the first hours the point on the curve stays only 1 mEq/L above baseline, whereas in the chronic response the difference rises to 4 mEq/L. [[K7 s. 2223]] The vertical axis shows not the patient’s total bicarbonate concentration but the expected change from baseline. [[K7 s. 2223]]</p></details>
<h3>Has CO₂ production increased, or has alveolar ventilation decreased?</h3>
<p>PaCO₂ varies with the ratio of CO₂ production to alveolar ventilation. [[K7 s. 2221]] Fat and carbohydrate metabolism produce CO₂, and the rate of production can be changed by muscle activity, body temperature and thyroid hormone activity. [[K7 s. 2221]] Because production does not change much in most situations, the most common cause is alveolar hypoventilation. [[K7 s. 2221–2222]]</p>
<dl class="yb02b-kartlar">
<dt>Respiratory centre and respiratory pump</dt><dd>Drugs, sleep disorders, obesity hypoventilation (Pickwickian) syndrome, cerebral ischaemia and trauma can depress central respiratory control. [[K7 s. 2222]] Myopathies and neuropathies can limit the muscle response, and flail chest and kyphoscoliosis can limit chest wall movement. [[K7 s. 2222]]</dd>
<dt>Pleura and airway</dt><dd>Pneumothorax and pleural effusion are pleural causes. [[K7 s. 2222]] In the upper airway consider a foreign body, tumour, laryngospasm or sleep disorder, and in the lower airway severe asthma, chronic obstructive pulmonary disease or tumour. [[K7 s. 2222]]</dd>
<dt>Lung and ventilator</dt><dd>Cardiogenic or non-cardiogenic pulmonary oedema, pulmonary embolism, pneumonia, aspiration and interstitial lung disease are part of the differential diagnosis. [[K7 s. 2223]] In a patient receiving mechanical ventilation, equipment failure may also be a cause of hypoventilation. [[K7 s. 2223]]</dd>
<dt>Increased CO₂ load</dt><dd>If the capacity to increase ventilation is limited, increased CO₂ production can precipitate acidosis in malignant hyperthermia, status epilepticus, thyroid storm, neuroleptic malignant syndrome or serotonin syndrome. [[K7 s. 2222]] Excess calorie load, severe shivering, prolonged seizures and extensive burns can also increase CO₂ production. [[K7 s. 2223]]</dd></dl></section>

<section class="wrap blk ders-sec" id="yb02b-ventilasyon"><h2>Which PaCO₂ is targeted in respiratory acidosis?</h2>
<p class="intro">The aim of treatment is to balance CO₂ production against its removal, and in most patients this requires increasing alveolar ventilation. [[K7 s. 2224]]</p>
${sekil('vent','How does alveolar ventilation change CO₂ elimination?','If a patient with chronic hypercapnia develops acute respiratory failure, the target is the patient’s baseline PaCO₂. [[K7 s. 2224]]')}
<ul><li><b>Correct ventilation.</b> Depending on the cause, bronchodilatation, reversal of narcosis or improvement of lung compliance with diuresis can increase alveolar ventilation. [[K7 s. 2224]] Severe acidosis (pH &lt;7.20), CO₂ narcosis and respiratory muscle fatigue are indications for mechanical ventilation. [[K7 s. 2224]]</li>
<li><b>Assess oxygenation.</b> Because hypoxaemia is commonly present, increasing the inspired oxygen concentration is often necessary. [[K7 s. 2224]] In some patients with chronic hypercapnia, the respiratory drive may depend on hypoxaemia. [[K7 s. 2224–2225]] In these patients, relative hyperoxia or lowering PaCO₂ rapidly to 40 mmHg can trigger severe hypoventilation, and this PaCO₂ level also creates a state equivalent to respiratory alkalosis. [[K7 s. 2224–2225]]</li>
<li><b>Reduce production.</b> Dantrolene in malignant hyperthermia, antithyroid drugs in thyroid storm and calorie restriction in excessive enteral or parenteral feeding are cause-directed measures. [[K7 s. 2224]] The book gives muscle paralysis as an example of reducing CO₂ production caused by muscle activity in status epilepticus. [[K7 s. 2224]]</li></ul>
<div class="note plain"><b>Atlas note.</b> The book lists muscle paralysis in status epilepticus among the interventions that reduce CO₂ production. [[K7 s. 2224]] This is correct, but neuromuscular blockade does not treat seizure activity in the brain and masks it; antiepileptic treatment must continue.</div>
<h3>The limit of the buffer</h3>
<p>The need for intravenous NaHCO₃ in respiratory acidosis is rare; as an exception the book gives the combination of pH &lt;7.10 with HCO₃⁻ &lt;15 mEq/L. [[K7 s. 2224]] Because of the reaction H⁺ + HCO₃⁻ ⇌ CO₂ + H₂O, bicarbonate, especially as a bolus, transiently raises PaCO₂. [[K7 s. 2224]]</p>
<p>Carbicarb is a mixture of 0.3 M sodium bicarbonate and 0.3 M sodium carbonate, and during buffering it mainly generates bicarbonate. [[K7 s. 2224]] Trometamol (THAM) contains no sodium and may be a more effective intracellular buffer. [[K7 s. 2224]]</p>
<p>That they do not generate CO₂ is a theoretical advantage, but evidence that these two buffers are more effective than bicarbonate is very limited. [[K7 s. 2224]] The book states that, at the time of publication, neither was available for clinical use in the USA. [[K7 s. 2224]]</p></section>

<section class="wrap blk ders-sec" id="yb02b-acik"><h2>When bicarbonate falls, which anion takes its place?</h2>
<p class="intro">The initial finding in metabolic acidosis is a fall in plasma HCO₃⁻ concentration, and the plasma anion gap guides the search for the cause. [[K7 s. 2225]]</p>
${sekil('acik','Which anion accounts for a larger share of the total as bicarbonate falls?','If an unmeasured anion replaces bicarbonate, the gap widens; if chloride replaces it, the gap usually stays normal. [[K7 s. 2228–2229]]')}
<p>Bicarbonate falls in three ways: it is consumed while buffering a strong non-volatile acid, it is lost from the gastrointestinal tract or the kidney, or the extracellular fluid is rapidly diluted with bicarbonate-free fluid. [[K7 s. 2225]] If PaCO₂ does not fall in proportion, arterial pH decreases. [[K7 s. 2225]] In simple metabolic acidosis, the pulmonary response can produce hyperventilation as marked as Kussmaul respiration but usually cannot fully normalise pH. [[K7 s. 2225]]</p>
<div class="note"><b>Plasma anion gap</b> = [Na⁺] − ([Cl⁻] + [HCO₃⁻]); in the book’s example 140 − (104 + 24) = 12 mEq/L, and the normal range is 7–14 mEq/L. [[K7 s. 2226–2227]] In some calculations K⁺ is also added to the measured cations. [[K7 s. 2227]]</div>
<p>In plasma, total positive and negative charges are equal. [[K7 s. 2227]] The calculated gap shows the difference that remains when the sum of the unmeasured cations is subtracted from the sum of the unmeasured anions. [[K7 s. 2227]] In the formula that leaves K⁺ out, the unmeasured cations include K⁺, Ca²⁺ and Mg²⁺. [[K7 s. 2227]] The unmeasured anions include organic anions (including plasma proteins), phosphates and sulphates. [[K7 s. 2227]]</p>
<ul><li><b>Albumin effect.</b> The largest share of the normal gap, about 11 mEq/L, comes from albumin. [[K7 s. 2227]] Each 1 g/dL fall in albumin concentration reduces the expected gap by 2.5 mEq/L. [[K7 s. 2227]]</li>
<li><b>A rising gap.</b> The gap widens when unmeasured anions increase or unmeasured cations decrease. [[K7 s. 2227]] In acidosis, an elevated anion gap of up to 20 mEq/L may have limited diagnostic value on its own, whereas a gap above 30 mEq/L usually indicates a high anion gap acidosis. [[K7 s. 2227]] Metabolic alkalosis can also widen the gap through a reduction in extracellular volume, an increase in the charge on albumin and compensatory lactate production. [[K7 s. 2227]]</li>
<li><b>A narrowing gap.</b> The gap narrows when unmeasured anions decrease or unmeasured cations increase. [[K7 s. 2227]] Hypoalbuminaemia, bromide or lithium poisoning and multiple myeloma may accompany a low plasma anion gap. [[K7 s. 2227]]</li></ul>
<details><summary>How do you read the same numerical gap if albumin is low?</summary><p>With a 1 g/dL fall in albumin, other charges remaining the same, the 12 mEq/L gap in the book’s example falls to about 9.5 mEq/L. [[K7 s. 2227]] In this setting, the accumulation of new unmeasured anions raises the gap from this lower starting point. [[K7 s. 2227]] Therefore, when interpreting a single number, also take into account the contribution of albumin to the unmeasured anions. [[K7 s. 2227]]</p></details></section>

<section class="wrap blk ders-sec" id="yb02b-yuksek"><h2>Which acid has accumulated when the anion gap is high?</h2>
<p class="intro">When a strong non-volatile acid dissociates, H⁺ consumes bicarbonate to form CO₂, while the conjugate anion accumulates in the extracellular fluid. [[K7 s. 2228]]</p>
${sekil('asit','Identify how the exposure affects the target organ','Salicylate, methanol and ethylene glycol cause a high anion gap by different routes. [[K7 s. 2229]]')}
<h3>Acids produced in the body</h3>
<dl class="yb02b-kartlar"><dt>Acids the kidney cannot excrete</dt><dd>The kidney normally removes organic acids in the urine. [[K7 s. 2228]] In renal damage or failure, if the glomerular filtration rate falls below 20 mL/min, these acids accumulate and metabolic acidosis generally progresses. [[K7 s. 2228]] <a href="#/dersler/klinik/11b">Systemic effects of renal failure</a></dd>
<dt>Lactate production and utilisation</dt><dd>Lactic acid, the end product of anaerobic glycolysis, can accumulate rapidly in severe tissue hypoxia. [[K7 s. 2228]] This may result from hypoxaemia, ischaemia due to hypoperfusion, or the tissue’s inability to use oxygen, as in cyanide poisoning. [[K7 s. 2228]] Less often, the problem is reduced lactate utilisation, a function undertaken mainly by the liver and to a lesser extent the kidney. [[K7 s. 2228]] Hypoperfusion, alcoholism and liver disease can reduce lactate utilisation. [[K7 s. 2228]]</dd>
<dt>Limitations of lactate measurement in short bowel syndrome</dt><dd>The normal concentration of routinely measured lactate is 0.3–1.3 mEq/L. [[K7 s. 2228]] In short bowel syndrome, colonic bacteria can produce D-lactate from glucose and starch in food, and this product can pass into the systemic circulation. [[K7 s. 2228]] Because D-lactate is not recognised by the lactate dehydrogenase used in routine measurement, the test does not show this acid load. [[K7 s. 2228]]</dd>
<dt>Ketones and mixed acid load</dt><dd>Absolute or relative insulin deficiency can lead to hyperglycaemia, accumulation of β-hydroxybutyric acid and acetoacetic acid, and progressive diabetic ketoacidosis. [[K7 s. 2228]] Ketoacidosis can also be seen after starvation or excessive alcohol intake. [[K7 s. 2228]] In severe alcohol intoxication and non-ketotic hyperosmolar coma, lactic acid, ketoacids or other unidentified acids may contribute together to the picture. [[K7 s. 2228]]</dd>
<dt>Inborn errors of metabolism</dt><dd>In maple syrup urine disease, methylmalonic aciduria, propionic acidaemia and isovaleric acidaemia, accumulation of abnormal amino acids can produce a high gap. [[K7 s. 2228–2229]]</dd></dl>
<details><summary>How are oxygenation, perfusion and lactate utilisation distinguished?</summary><p>In hypoxaemia the tissue’s oxygen supply is reduced; in ischaemia the problem is that the blood carrying the oxygen does not reach the tissue adequately. [[K7 s. 2228]] In the cyanide example, the tissue cannot use the oxygen that reaches it. [[K7 s. 2228]] These three routes can increase lactate production, whereas in liver disease a reduction in the removal of lactate from the blood may also explain a high level. [[K7 s. 2228]]</p></details>
<h3>Ingested substances and other causes</h3>
<ul><li><b>Salicylate.</b> After ingestion of a large amount of salicylate, salicylic acid and acidic intermediates accumulate. [[K7 s. 2229]] Because salicylate also directly stimulates respiration, in most adults respiratory alkalosis is superimposed on the metabolic acidosis. [[K7 s. 2229]]</li>
<li><b>Methanol.</b> Alcohol dehydrogenase oxidises methanol slowly, and symptoms may be delayed until formic acid, which is toxic to the retina, is formed. [[K7 s. 2229]] Acidosis and retinitis are common, and several organic acids, including acetic acid, contribute to the raised gap. [[K7 s. 2229]]</li>
<li><b>Ethylene glycol.</b> Glycolic acid, formed through alcohol dehydrogenase, is the main cause of the acidosis. [[K7 s. 2229]] Oxalic acid formed subsequently can precipitate in the renal tubules and cause acute kidney injury. [[K7 s. 2229]]</li>
<li><b>Other causes.</b> The book’s differential diagnosis of a high gap also includes paraldehyde, toluene, sulphur and rhabdomyolysis. [[K7 s. 2226]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb02b-normal"><h2>With a normal gap, is the kidney responding to the acid load?</h2>
<p class="intro">In hyperchloraemic acidosis, chloride replaces the lost bicarbonate; the most common causes are loss from the gastrointestinal tract or kidney and excessive intravenous 0.9% NaCl. [[K7 s. 2229]]</p>
${sekil('idrar','Change the ammonium response and read the urine anion gap','In systemic acidosis, the expected excretion of ammonium chloride turns the urine anion gap negative. [[K7 s. 2229]]')}
<p>Calculate the urine anion gap as ([Na⁺] + [K⁺]) − [Cl⁻] in urine. [[K7 s. 2229]] Under usual conditions the result is positive or close to zero, and the main unmeasured cation is NH₄⁺. [[K7 s. 2229]] The appropriate renal response to metabolic acidosis is increased excretion of NH₄⁺ with Cl⁻, and the result is negative. [[K7 s. 2229]] If H⁺ or NH₄⁺ secretion is inadequate, as in renal failure or tubular acidosis, the result is positive despite systemic acidosis. [[K7 s. 2229]]</p>
<h3>Gastrointestinal tract and urinary diversion</h3>
<ul><li>Diarrhoeal fluid contains 20–50 mEq/L of bicarbonate, and diarrhoea is a common cause of hyperchloraemic acidosis. [[K7 s. 2230]] Loss of large volumes of bicarbonate-rich secretions from small bowel, biliary or pancreatic fistulas can produce the same picture. [[K7 s. 2226–2230]]</li>
<li>After ureterosigmoidostomy, or when a neobladder constructed from an ileal loop is too long or partly obstructed, hyperchloraemic acidosis commonly develops. [[K7 s. 2230]]</li>
<li>Among non-absorbable chloride-containing anion exchange resins, colestyramine binds bicarbonate in the gut. [[K7 s. 2230]] With excessive intake of calcium or magnesium chloride, the cations form insoluble salts with bicarbonate, resulting in bicarbonate loss and increased chloride absorption. [[K7 s. 2230]]</li></ul>
<h3>Locate the defect in renal tubular acidosis (RTA)</h3>
<p>Base loss through the kidney may result from failure to reabsorb filtered bicarbonate or from inadequate excretion of H⁺ as titratable acid and ammonium. [[K7 s. 2230]] Carbonic anhydrase inhibitors such as acetazolamide, and RTA, are associated with these defects. [[K7 s. 2230]]</p>
<p>In RTA, the kidney’s response to systemic acid production is inadequate, while other renal functions are normal. [[K7 s. 2230]] The book describes a urine pH that is inappropriately high for the systemic acidaemia as a sign of inadequate acidification. [[K7 s. 2230]] <a href="#/dersler/fizyoloji/68">Renal filtration and reabsorption</a></p>
<ul><li><b>Type 1.</b> There is a defect of H⁺ secretion in the distal tubule. [[K7 s. 2230]]</li>
<li><b>Type 2.</b> The proximal tubule cannot adequately reabsorb filtered bicarbonate. [[K7 s. 2230]]</li>
<li><b>Type 3.</b> Distal secretion and proximal reabsorption defects coexist. [[K7 s. 2230]]</li>
<li><b>Type 4.</b> There is aldosterone deficiency or renal insensitivity to aldosterone. [[K7 s. 2230]]</li></ul>
${sekil('rta','Find the type of RTA by selecting the tubular defect','Defects of distal secretion and of proximal reabsorption can occur separately or together. [[K7 s. 2230]]')}

<details><summary>Do the plasma anion gap and the urine anion gap answer the same question?</summary><p>A normal gap in plasma together with hyperchloraemia suggests that chloride has largely replaced bicarbonate. [[K7 s. 2229]] In urine, the question is whether the kidney responds to the systemic acid load by excreting more ammonium. [[K7 s. 2229]] In diarrhoea, for example, bicarbonate is lost in the gut, and the appropriate renal response to this loss is for the urine gap to become negative. [[K7 s. 2229–2230]]</p></details>
<h3>Administered fluid and chloride load</h3>
<p>If extracellular volume is rapidly expanded with chloride-rich, bicarbonate-free fluid, HCO₃⁻ is diluted in proportion to the volume given and Cl⁻ rises. [[K7 s. 2230–2231]] For this reason the authors prefer balanced salt solutions to 0.9% NaCl in fluid resuscitation. [[K7 s. 2231]]</p>
<p>In parenteral nutrition, amino acid infusions contain more organic cations than organic anions, and chloride, the counter-ion of the cationic amino acids, can contribute to hyperchloraemic acidosis. [[K7 s. 2231]] Ammonium chloride, lysine hydrochloride and arginine hydrochloride are also chloride-containing sources of acid. [[K7 s. 2226]] Giving a high chloride load, particularly for the treatment of metabolic alkalosis, can cause acidosis. [[K7 s. 2231]]</p></section>

<section class="wrap blk ders-sec" id="yb02b-tedavi"><h2>What is corrected first in metabolic acidosis?</h2>
<p class="intro">While the underlying disease is treated, any accompanying respiratory disorder is corrected first to limit the effects of severe acidaemia. [[K7 s. 2231]]</p>
${sekil('tedavi','Once ventilation is corrected, use pH to decide whether alkali is needed','In alkali therapy, serial blood gases help both to detect complications and to decide the next dose. [[K7 s. 2231]]')}
<ol><li><b>Ventilation.</b> If necessary, controlled ventilation with a PaCO₂ in the low 30s mmHg may help partially correct pH. [[K7 s. 2231]]</li>
<li><b>Decision on alkali.</b> If arterial pH remains below 7.20, alkali, usually as 7.5% NaHCO₃ solution, may need to be given. [[K7 s. 2231]] Because the CO₂ formed as acids consume bicarbonate can transiently raise PaCO₂, control of ventilation is important in severe acidaemia. [[K7 s. 2231]]</li>
<li><b>Dose and monitoring.</b> An empirical 1 mEq/kg may be given, or the amount may be calculated from the base excess and the estimated volume of distribution of bicarbonate. [[K7 s. 2231]] Both methods require serial blood gas measurements and monitoring for alkalosis from overcorrection and for sodium overload. [[K7 s. 2231]]</li>
<li><b>Response.</b> A rise in arterial pH above 7.25 is usually sufficient to remove the adverse physiological effects of acidaemia. [[K7 s. 2231]] In very severe or resistant acidaemia, acute haemodialysis with a bicarbonate dialysate may be needed. [[K7 s. 2231]]</li></ol>
<div class="note"><b>Cardiac arrest and low flow.</b> Routine use of large amounts of NaHCO₃ is not recommended, especially without laboratory monitoring. [[K7 s. 2231]] CO₂ enters cells rapidly while bicarbonate cannot enter easily, so paradoxical intracellular acidosis may develop in a patient with impaired CO₂ elimination. [[K7 s. 2231]] A clinical advantage of Carbicarb and THAM, which do not generate CO₂, has not been shown in these conditions. [[K7 s. 2231]]</div>
<details><summary>In resuscitation, is the pH target the same as treatment success?</summary><p>Correction of arterial pH may reduce the circulatory burden of acidaemia. [[K7 s. 2231]] However, in lactic acidosis, treatment is directed first at restoring adequate oxygenation and tissue perfusion. [[K7 s. 2232]]</p></details>
<h3>Cause-directed treatment</h3>
<ul><li><b>Diabetic ketoacidosis.</b> The fluid deficit produced by hyperglycaemic osmotic diuresis is replaced first, and treatment also covers insulin, potassium, phosphate and magnesium. [[K7 s. 2232]]</li>
<li><b>Lactic acidosis.</b> The priority is restoring adequate oxygenation and tissue perfusion. [[K7 s. 2232]]</li>
<li><b>Salicylate.</b> Raising urine pH above 7.0 with NaHCO₃ increases salicylate excretion. [[K7 s. 2232]]</li>
<li><b>Toxic alcohols.</b> In ethylene glycol poisoning, an ethanol infusion or fomepizole competes with ethylene glycol for the active site of alcohol dehydrogenase, limiting toxic metabolite formation; haemodialysis and haemofiltration are also among the options. [[K7 s. 2232]]</li></ul>
<div class="note plain"><b>Atlas note.</b> In this treatment sentence the book says “ethanol or ethylene glycol”. [[K7 s. 2232]] The correct statement is that the poisonings targeted by alcohol dehydrogenase inhibition are methanol and ethylene glycol. [[K7 s. 2229–2232]]</div></section>

<section class="wrap blk ders-sec" id="yb02b-doz"><h2>From the bicarbonate deficit to the first infusion</h2>
<p class="intro">The volume of distribution of bicarbonate is the volume in which intravenously given HCO₃⁻ is distributed; usually only a part of the calculated total amount is given in the first infusion. [[K7 s. 2232]]</p>
${sekil('doz','Change the distribution fraction and compare the two amounts','In the example, a bicarbonate distribution volume of 30% of body weight corresponds to 21 L in a 70 kg patient. Multiply this volume by the magnitude of the base deficit to obtain the total dose. [[K7 s. 2232]]')}
<p>The theoretical volume of distribution corresponds to the extracellular fluid, that is, about 25% of body weight. [[K7 s. 2232]] In reality, with the duration and severity of the acidosis this proportion varies over the range 25–60%, and the extent to which intracellular and bone buffers are used also contributes to this variability. [[K7 s. 2232]]</p>
<p>Read the calculation as two decisions: the volume of distribution takes you from the base deficit to the total amount, and the chosen share of this total determines the amount given first. [[K7 s. 2232]] Because the distribution fraction is an estimate, repeat blood gas analysis after the first infusion to guide the second dose. The initial calculation alone cannot determine that dose. [[K7 s. 2232]]</p>
<div class="card"><h3>Case card · 70 kg adult</h3><p>In the book’s worked example, a 70 kg man has a base deficit of −10 mEq/L and an estimated distribution fraction of 30%. [[K7 s. 2232]] Because the volume of distribution is 21 L, it is multiplied by the size of the deficit, 10 mEq/L, giving a total of 210 mEq. [[K7 s. 2232]] Usually 50% of this, 105 mEq in the example, is infused, and a new blood gas is taken to decide whether to continue. [[K7 s. 2232]]</p></div></section>

<section class="wrap blk ders-sec" id="yb02b-anestezi"><h2>How does acidaemia influence the choice of anaesthetic?</h2>
<p class="intro">Acidaemia can potentiate the depressant effect of most sedatives and anaesthetics on the central nervous system and circulation. [[K7 s. 2232–2233]]</p>
<ul><li><b>Circulation.</b> The circulatory depressant effect of volatile or intravenous anaesthetics may increase. [[K7 s. 2233]] A drug that rapidly reduces sympathetic tone can leave the circulatory depressant effect of acidaemia unopposed. [[K7 s. 2233]]</li>
<li><b>Rhythm.</b> In the presence of acidosis, the tendency of halothane to cause arrhythmias increases. [[K7 s. 2233]]</li>
<li><b>Muscle relaxant.</b> If acidosis is accompanied by hyperkalaemia, suxamethonium is usually avoided to prevent a further rise in potassium. [[K7 s. 2233]]</li></ul>
${sekil('anestezi','Watch ventricular contraction as sympathetic tone falls','Circulatory depression, arrhythmia and hyperkalaemia vary in clinical importance according to the drug used. [[K7 s. 2233]]')}

<div class="note plain"><b>Atlas note.</b> The book says that in acidosis the non-ionised fraction of most opioids increases, and that this enhances entry into the brain and sedation. [[K7 s. 2232–2233]] The correct statement is that, for a weak base, the protonated (ionised) fraction increases as pH falls. [[K7 s. 2232–2233]]</div></section>

<section class="wrap blk ders-sec" id="yb02b-p1"><h2>Part I · Multiple true–false</h2>
<div class="viz"><div data-viz="mtf" data-q="yb02b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb02b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb02b-3"></div></div></section>

<section class="wrap blk ders-sec" id="yb02b-p2"><h2>Part II · SOE 4 · Intensive care and resuscitation</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>The 70 kg adult in the book has a base deficit of −10 mEq/L and an estimated bicarbonate distribution fraction of 30%. [[K7 s. 2232]] Given these findings in intensive care, what would you correct before deciding whether to give alkali? If alkali is needed, how do you calculate the first infusion and when do you reassess?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>I correct any accompanying respiratory disorder and assess arterial pH and CO₂ elimination. [[K7 s. 2231]]</li>
<li>If pH remains below 7.20, alkali may be considered, while treatment of the underlying cause continues at the same time. [[K7 s. 2231]]</li>
<li>I calculate 21 L × 10 mEq/L = 210 mEq and, in the book’s example, set aside 105 mEq for the first infusion. [[K7 s. 2232]]</li>
<li>I repeat the blood gas and watch for a rise in PaCO₂, overcorrection with alkali and the sodium load. [[K7 s. 2231–2232]] In resistant severe acidaemia I consider haemodialysis with bicarbonate. [[K7 s. 2231]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Draw an arrow from the consumption of bicarbonate to the formation of CO₂, then show the routes of elimination and entry into the cell. [[K7 s. 2231]] Use this drawing to explain the drawback of routine high doses in low flow. [[K7 s. 2231]]</div>
<h3>Additional questions</h3><ul><li>What are the first two treatment targets in lactic acidosis? [[K7 s. 2232]]</li><li>In a patient whose PaCO₂ is rising, how do you distinguish acute from chronic compensation using bicarbonate? [[K7 s. 2223]]</li><li>In hyperchloraemic acidosis, what does a negative urine anion gap tell you about the kidney’s response? [[K7 s. 2229]]</li></ul></section>
<section class="wrap blk ders-sec" id="yb02b-ozet"><h2>Summary</h2><ul class="ozet">
<li>When assessing a primary rise in PaCO₂, consider both CO₂ production and alveolar ventilation, and take the elapsed time into account when interpreting the bicarbonate response. [[K7 s. 2221–2223]]</li>
<li>In a primary fall in HCO₃⁻, the plasma anion gap guides the differential diagnosis, and hypoalbuminaemia can reduce the gap. [[K7 s. 2225–2227]]</li>
<li>With a normal gap and hyperchloraemia, the urine anion gap helps assess the kidney’s response to the acid load. [[K7 s. 2229]]</li>
<li>In severe metabolic acidaemia, correct ventilation and treat the underlying cause, and if alkali is needed, monitor the response with serial blood gases. [[K7 s. 2231–2232]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="02b"></div>
<nav class="yb02b-gecis" aria-label="Lesson navigation"><a href="#/dersler/yogun/02a">← Acid–base chemistry, buffers and compensation</a><a href="#/dersler/yogun/02c">Next: Alkalosis, diagnosis of acid–base disorders and blood gas measurement →</a></nav></section> `,
  };
})();
