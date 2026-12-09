VERI.sorular = VERI.sorular || {};
VERI.sorular['yb01a-1'] = {
  no: 1, kok: 'Solutions and compartments', kagit: 'Paper A · Intensive care', kaynak: '[[K7 s. 2134–2139]]',
  onermeler: [
    { t: 'The denominator of molality is the volume of the solution in litres.', d: false, n: 'Molality is the number of moles per kilogram of solvent. [[K7 s. 2134]]' },
    { t: 'An isotonic solution does not change the volume of the cell.', d: true, n: 'Tonicity is defined by its effect on cell volume. [[K7 s. 2135]]' },
    { t: 'Plasma and interstitial fluid have similar protein concentrations.', d: false, n: 'The endothelium restricts the passage of protein; protein concentration is 7 g/dL in plasma and 2 g/dL in the interstitium. [[K7 s. 2136]] [[K7 s. 2138]]' },
    { t: 'During ischaemia, failure of the sodium-potassium pump can make the cell swell.', d: true, n: 'When the pump fails, the osmotic balance inside the cell is disturbed and water enters the cell. [[K7 s. 2136–2137]]' },
    { t: 'Glucose crosses the lipid layer of the cell membrane without a carrier.', d: false, n: 'Carrier proteins in the membrane facilitate glucose diffusion. [[K7 s. 2139]]' },
  ],
};
VERI.sorular['yb01a-2'] = {
  no: 2, kok: 'Capillary exchange and fluid load', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2137–2144]]',
  onermeler: [
    { t: 'When interstitial pressure becomes positive, free fluid in the tissue can increase rapidly.', d: true, n: 'The increase in free water in the gel explains oedema and why additional volume goes to the interstitium. [[K7 s. 2137]]' },
    { t: 'In the book\'s capillary example, the net pressure at the arterial end is directed out of the vessel.', d: true, n: 'The outward pressures (30 + 5 + 6 mmHg) are opposed by an inward pressure of 28 mmHg, giving a net outward pressure of 13 mmHg. [[K7 s. 2141]]' },
    { t: 'Lymph flow returns all of the filtered fluid to the circulation.', d: false, n: 'In the classic model, about 10% of the filtrate returns via the lymphatics. [[K7 s. 2140]]' },
    { t: 'In the example, two litres of free water expand both the intracellular and the extracellular space.', d: true, n: 'The water gain is 1.2 L intracellularly and 0.8 L extracellularly. [[K7 s. 2144]]' },
    { t: 'In the same example, two litres of isotonic saline lower plasma osmolality.', d: false, n: 'Osmolality stays at 280 mOsm/kg while extracellular volume increases. [[K7 s. 2144]]' },
  ],
};
VERI.sorular['yb01a-3'] = {
  no: 3, kok: 'Osmolal gap and regulation of water balance', kagit: 'Paper B · Intensive care', kaynak: '[[K7 s. 2145–2147]]',
  onermeler: [
    { t: 'Urea is an essential term in the calculation of effective osmolality.', d: false, n: 'Because urea crosses the cell membrane easily, it is excluded from the calculation of effective osmolality. [[K7 s. 2145]]' },
    { t: 'An osmolal gap may be seen in ketoacidosis.', d: true, n: 'A high concentration of ketone bodies can widen the gap between measured and calculated osmolality. [[K7 s. 2145]]' },
    { t: 'Stretch of the atrium can increase sodium and water excretion.', d: true, n: 'Atrial stretch increases the release of natriuretic peptide. [[K7 s. 2146]]' },
    { t: 'Pain can increase ADH release independently of the osmotic stimulus.', d: true, n: 'Sympathetic activity increased by pain promotes ADH release. [[K7 s. 2146]]' },
    { t: 'Thirst defends against hyperosmolality by increasing water intake.', d: true, n: 'Thirst stimulates drinking and forms the main defence against hypernatraemia. [[K7 s. 2146–2147]]' },
  ],
};

const YB01A_NAV = [
  ['uyari','Clinical priorities'], ['tonisite','Tonicity'], ['hacim','Compartments'], ['bariyer','Two barriers'],
  ['kapiller','Capillary pressures'], ['bilanco','Water balance'], ['yuk','Fluid load'], ['acik','Osmolal gap'],
  ['kontrol','ADH and thirst'], ['p1','Part I'], ['p2','Part II'], ['ozet','Summary'],
];
// Şekil yüklenene kadar aynı seçimlerin kaynaklı açıklamaları okunabilir.
const YB01A_OKUMA = {
  uyari: [
    'When interpreting plasma sodium, assess the neurological findings and the rate of correction together. [[K7 s. 2132]]',
    'In potassium disorders, cardiac effects and severe muscle weakness can determine the urgency of intravenous replacement. [[K7 s. 2133]]',
    'Symptomatic calcium disorders require prompt treatment. The choice of treatment depends on whether calcium is high or low. [[K7 s. 2133]]',
    'In a patient with severely low phosphate after surgery, the need for ventilation may result from muscle weakness. [[K7 s. 2133]]',
    'Magnesium excess carries a risk of respiratory and cardiac arrest, while magnesium deficiency increases the risk of arrhythmia. [[K7 s. 2133]]',
  ],
  tonisite: [
    'An isotonic external fluid preserves cell volume; the dashed outline shows the initial cell size. [[K7 s. 2135]]',
    'In a hypotonic fluid, water enters the cell and the cell expands beyond its original outline. [[K7 s. 2135]] [[K7 s. 2139]]',
    'In a hypertonic fluid, water leaves the cell and the final cell volume is smaller than the initial volume. [[K7 s. 2135]] [[K7 s. 2139]]',
  ],
  hacim: [
    'The 28 L of intracellular water corresponds to 40% of body weight and about 67% of total water. [[K7 s. 2135]]',
    'The 10.5 L of water in the interstitium makes up 15% of body weight and 25% of total water. [[K7 s. 2135]]',
    'The 3.5 L of water in plasma is 5% of body weight and about 8% of total water. [[K7 s. 2135]]',
  ],
  kapiller: [
    'At the arterial end, the sum of the three outward contributions exceeds the inward plasma oncotic pressure, so water moves towards the tissue. [[K7 s. 2141]]',
    'At the venous end, as the outward hydrostatic contribution falls, plasma oncotic pressure predominates and the net direction is into the vessel. [[K7 s. 2141]]',
  ],
  odem: [
    'In the first phase, when extracellular volume increases, blood volume also rises and interstitial fluid expands. [[K7 s. 2137–2138]]',
    'When interstitial pressure becomes positive, free fluid accumulates rapidly; the blood volume curve flattens while tissue oedema increases. [[K7 s. 2137–2138]]',
  ],
  bilanco: [
    'In daily intake, count metabolic water separately and find the remaining water by subtracting the metabolic amount from total intake. [[K7 s. 2142]]',
    'In daily output, evaporation from the skin and sweat are separate items, and evaporation via respiration is also included in the balance. [[K7 s. 2142]]',
  ],
  yuk: [
    'In the load calculation, the two compartments start at the same osmolality, with a combined volume of 42 L and zero initial water gain in each. [[K7 s. 2143]]',
    'With isotonic saline, intracellular volume and osmolality are preserved, and the increase in extracellular volume equals the volume of fluid given. [[K7 s. 2144]]',
    'When free water is added, osmolality falls while the total amount of solute particles stays constant, and both compartments gain water. [[K7 s. 2144]]',
    'With a hypertonic load without water, total water is preserved; the water gained by the extracellular space equals the amount lost by the intracellular space. [[K7 s. 2144]]',
  ],
  acik: [
    'When calculating total plasma osmolality, include blood urea nitrogen and glucose using the unit conversions given in the book. [[K7 s. 2145]]',
    'When calculating effective osmolality, bear in mind that urea crosses the cell membrane easily, and keep the glucose term. [[K7 s. 2145]]',
    'When interpreting the difference between measured and calculated totals, consider both unexpected solutes and the water fraction of plasma. [[K7 s. 2145]]',
  ],
  kontrol: [
    'Shrinkage of the osmoreceptor stimulates ADH release from the posterior pituitary; the kidney retains water while thirst also supports water intake. [[K7 s. 2146]]',
    'Swelling of the osmoreceptor suppresses ADH release; the water diuresis helps plasma osmolality to rise again. [[K7 s. 2146]]',
    'Decreased wall tension increases ADH release by a reflex pathway and promotes water reabsorption in the collecting tubule. [[K7 s. 2146]]',
    'Increased stretch suppresses ADH release; stretch of the atrium also increases ANP release and so contributes to water and sodium excretion. [[K7 s. 2146]]',
  ],
};
const yb01aSekil = (ad, baslik, aciklama) => `<figure class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb01a_${ad}">${(YB01A_OKUMA[ad] || []).map(m => `<p>${m}</p>`).join('')}</div><figcaption class="viz-cap" aria-live="polite">${aciklama}</figcaption></figure>`;

SAYFALAR['dersler/yogun/01a'] = {
  grup: 'dersler', eyebrow: 'Intensive care · Chapter 1 · Lesson 01a', baslik: 'Fluid compartments, osmolality and water balance',
  lede: 'When does the same two-litre fluid load cause cells to swell, and when might it worsen oedema outside the vessels? How do you interpret plasma sodium and circulating volume separately?',
  html: `
<nav class="wrap ders-nav" aria-label="In this lesson">${YB01A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb01a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb01a-uyari"><h2>Which finding takes priority in the perioperative period?</h2>
<p class="intro">During surgery, large volumes of intravenous fluid and blood components may be needed to replace fluid deficits and blood loss. [[K7 s. 2133]]</p>
${yb01aSekil('uyari','Select the electrolyte and see the function under threat','Marked fluid and electrolyte disturbances can rapidly affect the circulation, the nervous system and neuromuscular function. [[K7 s. 2133]]')}
${yb01aSekil('periop_res','Postoperative fluid therapy and monitoring','Select the bedside items to see which clinical finding each is linked to.')}
<p>These disturbances are common in the perioperative period. [[K7 s. 2133]] For assessing volume and choosing the fluid to give, see <a href="#/dersler/klinik/25a">clinical fluid therapy</a>; for the buffer response, see <a href="#/dersler/fizyoloji/70">acid–base physiology</a>.</p>
<div class="yb01a-kartlar">
<article class="card"><h3>Sodium and volume</h3><p>Signs of severe hyponatraemia are generally seen when plasma sodium is below 120 mEq/L. [[K7 s. 2132]] Overly rapid correction is associated with demyelination in the pons (central pontine myelinolysis) and with the osmotic demyelination syndrome involving pontine or extrapontine areas. [[K7 s. 2132]] The neurological sequelae may be temporary or permanent. [[K7 s. 2132]]</p><p>With an increase in extracellular volume, pulmonary interstitial or alveolar oedema, a large pleural effusion or excess ascitic fluid can impair gas exchange. [[K7 s. 2132]]</p></article>
<article class="card"><h3>Potassium</h3><p>Intravenous potassium chloride is generally reserved for patients with marked cardiac signs or severe muscle weakness, or at risk of these. [[K7 s. 2133]] The first aim is to remove the immediate danger; replacing the whole potassium deficit is a separate goal. [[K7 s. 2133]] The book recommends that hyperkalaemia above 6 mEq/L always be corrected because it can be fatal. [[K7 s. 2133]]</p></article>
<article class="card"><h3>Calcium</h3><p>Symptomatic hypercalcaemia requires rapid treatment. [[K7 s. 2133]] K7 describes first rehydration with intravenous saline, then diuresis with a loop diuretic to speed calcium excretion (urine 200–300 mL/h). [[K7 s. 2133]] Symptomatic hypocalcaemia is an emergency; the book states that 3–5 mL of 10% calcium chloride or 10–20 mL of 10% calcium gluconate should be given intravenously without delay. [[K7 s. 2133]]</p></article>
<article class="card"><h3>Phosphate and magnesium</h3><p>In severe hypophosphataemia, muscle weakness may require postoperative mechanical ventilation in some patients. [[K7 s. 2133]] Severe hypermagnesaemia can cause respiratory and cardiac arrest. [[K7 s. 2133]] Isolated hypomagnesaemia predisposes to cardiac arrhythmia and should therefore be corrected before elective procedures. [[K7 s. 2133]]</p></article></div></section>

<section class="wrap blk ders-sec" id="yb01a-tonisite"><h2>What does the concentration in the bag mean for the cell?</h2>
<p class="intro">When describing a solution, distinguish between the amount of solute, the number of particles it produces and its effect on cell volume. [[K7 s. 2134–2135]]</p>
${yb01aSekil('tonisite','Change the external fluid and watch the cell\'s response','In a hypotonic environment the cell enlarges, in a hypertonic environment it shrinks, and in an isotonic environment it keeps its volume. [[K7 s. 2135]]')}
<p>In clinical practice, older concentration expressions are used alongside SI units. [[K7 s. 2134]] The amount is given in grams, moles or equivalents, while the denominator may be the volume of the solution or the mass of the solvent. [[K7 s. 2134]]</p>
<dl class="yb01a-sozluk">
<dt>Mole and equivalent</dt><dd>One mole corresponds to 6.02 × 10²³ molecules. [[K7 s. 2134]] The number of equivalents of an ion is the number of moles multiplied by the magnitude of its valence. [[K7 s. 2134]] One litre of 1 M MgCl₂ solution contains 2 equivalents of magnesium and 2 of chloride. [[K7 s. 2134]]</dd>
<dt>Molarity and molality</dt><dd>Molarity gives the number of moles in one litre of solution (mol/L or M); molality gives the number of moles in one kilogram of solvent. [[K7 s. 2134]]</dd>
<dt>Osmole and osmolality</dt><dd>One mole of a substance that does not dissociate is one osmole; with complete ionisation, the number of particles produced by one mole is counted. [[K7 s. 2134]] One mole of NaCl ideally gives two osmoles, but cation–anion interaction reduces the activity and the salt behaves as if about 75% ionised. [[K7 s. 2134–2135]]</dd>
<dt>Volume or mass?</dt><dd>Osmolarity is the number of osmoles per litre of solution and osmolality the number of osmoles per kilogram of solvent. [[K7 s. 2135]] Tonicity, often used synonymously with these two terms, is defined by the change a solution produces in cell volume. [[K7 s. 2135]]</dd></dl>
<p>In osmosis, a difference in the concentration of particles that cannot cross a semipermeable membrane draws water towards the side where these particles are concentrated. [[K7 s. 2134]] The pressure that must be applied to stop net water entry on this side is the osmotic pressure. [[K7 s. 2134]]</p>
<p>The average kinetic energy of particles is similar regardless of their mass, so osmotic pressure is generally determined by the number of particles that cannot cross the membrane. [[K7 s. 2132]] A difference of 1 mOsm/L between two solutions produces an osmotic pressure of 19.3 mmHg. [[K7 s. 2135]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-hacim"><h2>Body water percentages and the role of sodium</h2>
<p class="intro">Extracellular fluid delivers nutrients and electrolytes to cells and removes waste, and its circulating part is especially vital. [[K7 s. 2137]]</p>
${yb01aSekil('hacim','Select a compartment in a 70 kg man','The cell membrane separates the intracellular and extracellular spaces, and the vascular endothelium separates plasma from interstitial fluid. [[K7 s. 2135]]')}
<p>When using <a href="#/dersler/fizyoloji/01">the basic distribution of body fluids</a> in clinical calculations, state the denominator. [[K7 s. 2135]] In an average 70 kg man, total water is 42 L, which is 60% of body weight. [[K7 s. 2135]] Of this, 28 L is inside cells, 10.5 L outside cells and vascular endothelium, and 3.5 L inside vessels. [[K7 s. 2135]]</p>
<p>At birth about 75% of body weight is water, and at one month 65%. [[K7 s. 2142]] In adults the water fraction is 60% in men and 50% in women; the book explains the difference by the share of adipose tissue. [[K7 s. 2142]] In obesity and in old age, water also accounts for a smaller fraction of body weight because body fat accounts for a larger fraction. [[K7 s. 2142]]</p>
<h3>Which substance stays on which side?</h3>
<p>The selective permeability of membranes retains different substances on the two sides, and their osmotic effect determines the water volume of the compartment. [[K7 s. 2136]] In the comparison below, ions are in mEq/L, protein in g/dL and molar mass in g/mol. [[K7 s. 2136]]</p>
<table class="yb01a-tablo"><caption>Concentrations and molar masses by compartment [[K7 s. 2136]]</caption><thead><tr><th>Substance</th><th>Intracellular</th><th>Plasma</th><th>Interstitium</th><th>Molar mass</th></tr></thead><tbody>
${[
  ['Sodium','10','145','142','23,0'], ['Potassium','140','4','4','39,1'], ['Calcium','&lt;1','3','3','40,1'],
  ['Magnesium','50','2','2','24,3'], ['Chloride','4','105','110','35,5'], ['Bicarbonate','10','24','28','61,0'],
  ['Phosphorus','75','2','2','31,0'], ['Protein','16','7','2','—']
].map(([ad,...hucre])=>`<tr><th scope="row">${ad}</th>${hucre.map(x=>`<td>${x}</td>`).join('')}</tr>`).join('')}
</tbody></table>
<p>The 31 g/mol in the phosphorus row refers to the element; the molar mass of phosphate (PO₄³⁻) is 95 g/mol. [[K7 s. 2136]]</p>
<p>The cell membrane is impermeable to Na⁺ and, to a lesser extent, to K⁺. [[K7 s. 2136]] The ATP-driven pump sends three Na⁺ out while taking two K⁺ in, so that the main osmotic determinant is potassium inside and sodium outside. [[K7 s. 2136]]</p>
<p>Protein anions remaining in the cell attract water, and the unequal exchange ratio of the pump prevents relative intracellular hyperosmolality. [[K7 s. 2136–2137]] When the pump fails in ischaemia or hypoxia, the cell gradually swells. [[K7 s. 2137]] The change in extracellular volume is related to total body sodium, which is determined by intake, renal excretion and extrarenal losses. [[K7 s. 2137]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-bariyer"><h2>Two barriers between plasma and the cell</h2>
<p class="intro">The electrolyte composition of plasma and interstitial fluid is similar, whereas the endothelium largely restricts the passage of plasma proteins, especially albumin. [[K7 s. 2138]]</p>
${yb01aSekil('bariyer','Cross-section from the lumen to the tissue cell','The capillary wall consists of a single layer of endothelial cells and their basement membrane. [[K7 s. 2139]]')}
<p>Most of the exchange of water and solutes between compartments occurs by diffusion, arising from the random movement of molecules driven by their kinetic energy. [[K7 s. 2138]] Its rate is affected by the permeability of the membrane and the concentration difference, and also by the pressure difference, because pressure increases kinetic energy. [[K7 s. 2138–2139]] For charged particles, the electrical potential difference between the two sides of the membrane is also important. [[K7 s. 2139]]</p>
<div class="yb01a-kartlar"><article class="card"><h3>Capillary endothelium</h3>
<p>The typical wall is about 0.5 µm thick, and the cleft between neighbouring cells is 6–7 nm wide. [[K7 s. 2139]] Oxygen, carbon dioxide, water and lipid-soluble substances can cross the membranes on the two faces of the endothelial cell. [[K7 s. 2139]] Small water-soluble substances such as sodium, chloride, potassium and glucose pass easily through the clefts between cells. [[K7 s. 2139]]</p>
<p>Large plasma proteins pass through these clefts with difficulty; the book gives the liver and lungs, where the clefts are wider, as exceptions. [[K7 s. 2139]] Protein reaching the interstitium returns to the circulation via the lymph, and the protein concentration of interstitial fluid remains about 2 g/dL. [[K7 s. 2138]]</p></article>
<article class="card"><h3>Membrane of the tissue cell</h3>
<p>Oxygen, carbon dioxide, water and lipid-soluble molecules can pass directly through the lipid bilayer. [[K7 s. 2139]] Na⁺, K⁺ and Ca²⁺, however, pass through specific ion channels, and the opening of the channel depends on voltage or, in some channels, on the binding of a ligand such as acetylcholine to a receptor. [[K7 s. 2139]]</p>
<p>Glucose and amino acids cross by facilitated diffusion, binding reversibly to carriers in the membrane. [[K7 s. 2139]] Water moves from the side with low osmolality to the side with high osmolality because of the difference produced by the substances that cannot cross. [[K7 s. 2139]] <a href="#/dersler/fizyoloji/04">Transport across the cell membrane</a></p></article></div></section>

<section class="wrap blk ders-sec" id="yb01a-kapiller"><h2>When does filtered fluid accumulate in the tissue?</h2>
<p class="intro">Both hydrostatic and osmotic forces determine the direction of water across the capillary wall, and both forces act at the arterial and the venous end. [[K7 s. 2140]]</p>
${yb01aSekil('kapiller','Move the slider and add up the four pressures','In K7\'s classic example, there is a tendency for filtration outward at the arterial end and return inward at the venous end. [[K7 s. 2140–2141]]')}
<p>At the arterial end, capillary hydrostatic pressure contributes 30 mmHg outward. [[K7 s. 2141]] The negative hydrostatic pressure of the interstitium adds 5 mmHg outward, and the oncotic effect of interstitial proteins adds 6 mmHg more outward. [[K7 s. 2141]] When plasma oncotic pressure pulls 28 mmHg inward, the net pressure is 13 mmHg outward. [[K7 s. 2141]]</p>
<p>At the venous end, the capillary hydrostatic contribution falls to 10 mmHg, and with the other three contributions unchanged, the net pressure is 7 mmHg inward. [[K7 s. 2141]] The magnitude of the forces varies with the tissue bed. [[K7 s. 2140]] Arterial capillary pressure is determined by precapillary sphincter tone. [[K7 s. 2140]] In the glomerulus, which requires high pressure, precapillary sphincter tone is low, whereas in low-pressure muscle capillaries the tone is high. [[K7 s. 2140]]</p>
<p>In the book's model, about 90% of the filtrate is reabsorbed into the capillaries, and the remaining 10% (about 2 mL/min) returns from the interstitium into the vessels via the lymph. [[K7 s. 2140]] <a href="#/dersler/fizyoloji/36">Capillaries and endothelium</a> · <a href="#/dersler/fizyoloji/39">Lymphatic system</a></p>
${yb01aSekil('odem','Watch blood volume as the interstitium fills','An initial increase in extracellular volume expands both spaces. Further expansion occurs mainly in the interstitium. [[K7 s. 2137–2138]]')}
<p>Normally most interstitial water is in a gel bound to proteoglycans, free fluid is scant, and tissue pressure is thought to be about −5 mmHg. [[K7 s. 2137]] As volume increases, pressure rises, and when it becomes positive, free fluid accumulates rapidly in the gel. [[K7 s. 2137]] At this stage the additional volume expands only the interstitium and tissue oedema becomes prominent. [[K7 s. 2137]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-bilanco"><h2>Balance daily water intake and losses</h2>
<p class="intro">In a normal adult, an average daily water intake of 2,500 mL matches an equal water loss. [[K7 s. 2142]]</p>
${yb01aSekil('bilanco','Compare water intake and routes of loss','The roughly 300 mL of water produced when metabolism uses energy substrates is included in the total daily intake. [[K7 s. 2142]]')}
<p>Of the average daily output, 1,500 mL is lost in urine, 400 mL by evaporation from the respiratory tract and 400 mL by evaporation from the skin. [[K7 s. 2142]] Losses of 100 mL each in sweat and faeces complete the total of 2,500 mL. [[K7 s. 2142]]</p>
<p>Evaporation also contributes to thermoregulation, accounting for 20–25% of normal heat loss. [[K7 s. 2142]] To preserve the water content of tissue, intracellular and extracellular osmolality are tightly controlled, and a change in cell volume can cause marked loss of function, especially in the brain. [[K7 s. 2142]]</p></section>

<section class="wrap blk ders-sec" id="yb01a-yuk"><h2>From the same starting point to three different fluid loads</h2>
<p class="intro">In extracellular fluid, osmolality is the sum of the concentrations of dissolved particles, about 90% of which are sodium and its accompanying anions. [[K7 s. 2142]]</p>
${yb01aSekil('yuk','Estimate the volumes of the two compartments before selecting the load','Because the intracellular and extracellular spaces are in osmotic equilibrium, plasma sodium generally reflects the osmolality of the whole body. [[K7 s. 2143]]')}
<p>As a first approximation, plasma osmolality is written as ≈ 2 × [Na⁺]. [[K7 s. 2142]] For the whole body, the numerator is the total amount of osmoles inside and outside cells and the denominator is total body water. [[K7 s. 2143]] Counting the main cations and the accompanying anions, the numerator becomes about 2 × (extracellular Na⁺ amount + intracellular K⁺ amount). [[K7 s. 2142–2143]] Substantial potassium losses can therefore contribute to hyponatraemia. [[K7 s. 2143]]</p>
<div class="note plain"><b>Atlas note.</b> In the combined equation, the book keeps the factor of 2 in the numerator for plasma [Na⁺]. [[K7 s. 2143]] When the two earlier relations are combined, this factor cancels, giving [Na⁺] ≈ (extracellular Na⁺ amount + intracellular K⁺ amount) / total body water. [[K7 s. 2142–2143]]</div>
<div class="yb01a-kartlar">
<article class="card"><h3>Initial calculation</h3><p>K7's load calculation divides 42 L of water in a 70 kg man, as an example, into 25 L of intracellular and 17 L of extracellular fluid. [[K7 s. 2143–2145]] Starting at 280 mOsm/kg in both places, of the total 11,760 mOsm, 7,000 is inside and 4,760 outside. [[K7 s. 2143]] Initially the net water gain is zero in both spaces, and extracellular sodium is 280 / 2 = 140 mEq/L. [[K7 s. 2143]]</p></article>
<article class="card"><h3>2 L isotonic saline</h3><p>Total water rises to 44 L, and the total amount of particles rises to 12,320 mOsm, so osmolality stays at 280 mOsm/kg. [[K7 s. 2144]] The 5,320 mOsm outside is distributed in 19 L, while 7,000 mOsm and 25 L are preserved inside. [[K7 s. 2144]] Both litres remain in the extracellular space. [[K7 s. 2144]]</p></article>
<article class="card"><h3>2 L free water</h3><p>Because water rises to 44 L without any added osmoles, osmolality becomes 11,760 / 44 ≈ 267 mOsm/kg. [[K7 s. 2144]] Intracellular water rises to 7,000 / 267 ≈ 26.2 L and extracellular to 17.8 L; the gains are 1.2 and 0.8 L respectively. [[K7 s. 2144]] In K7's rounded calculation, extracellular sodium falls to about 133 mEq/L. [[K7 s. 2144]]</p></article>
<article class="card"><h3>Hypertonic load without water</h3><p>The table labels this example “600 mEq NaCl” and in the calculation adds 600 mOsm to the extracellular space. [[K7 s. 2144]] With this numerical assumption, 12,360 mOsm / 42 kg ≈ 294 mOsm/kg. [[K7 s. 2144]] The 5,360 mOsm outside holds about 18.2 L of water, leaving 23.8 L inside. [[K7 s. 2144]] Thus 1.2 L of water moves from inside to outside, and extracellular sodium rises to about 147 mEq/L. [[K7 s. 2144]]</p></article></div>
<div class="note plain"><b>Atlas note.</b> The book uses mEq in the heading of the hypertonic load, whereas the volumes in the rows are found by adding 600 mOsm of particles. [[K7 s. 2144]] Since equivalents count electrical charge and osmoles count the amount of particles, these two units cannot be used interchangeably. [[K7 s. 2134]]</div></section>

<section class="wrap blk ders-sec" id="yb01a-acik"><h2>If the measured value exceeds the calculation</h2>
<p class="intro">In disease, glucose, and to a lesser extent urea, can contribute significantly to extracellular osmolality. [[K7 s. 2145]]</p>
${yb01aSekil('acik','Which particles are included in the calculation?','Urea crosses the cell membrane easily, so it is excluded from the calculation of effective osmolality. [[K7 s. 2145]]')}
<p><b>Calculated osmolality ≈ 2 × [Na⁺] + glucose / 18 + BUN / 2.8</b>, and the result is in mOsm/kg. [[K7 s. 2145]] Use sodium in mEq/L, and glucose and blood urea nitrogen (BUN) in mg/dL. [[K7 s. 2145]] For effective osmolality, take 2 × [Na⁺] + glucose / 18. [[K7 s. 2145]]</p>
<p>K7 gives the usual plasma range as 280–290 mOsm/L, expressed in volume units. [[K7 s. 2145]] For every 62 mg/dL rise in glucose, a fall in plasma sodium of about 1 mEq/L is expected. [[K7 s. 2145]] The difference between measured osmolality and the calculated total osmolality is called the <b>osmolal gap</b>. [[K7 s. 2145]]</p>
<ul><li><b>A molecule not included in the calculation.</b> A marked gap suggests a high plasma concentration of an osmotically active substance such as ethanol, methanol, ethylene glycol, isopropyl alcohol or mannitol. [[K7 s. 2145]]</li>
<li><b>Accumulated or administered solute.</b> Small molecules retained in chronic kidney disease, ketone bodies increased in ketoacidosis, or large amounts of glycine absorbed during transurethral resection of the prostate can produce a gap. [[K7 s. 2145]] <a href="#/dersler/klinik/12a">TURP syndrome</a></li>
<li><b>Water fraction of plasma.</b> Normally plasma is 93% water and 7% lipid and protein. [[K7 s. 2145]] In marked hyperlipidaemia or hyperproteinaemia, the non-water volume increases; plasma sodium may be measured as low while the sodium concentration in plasma water and true osmolality may remain normal. [[K7 s. 2145]] An osmolal gap may also be seen in this case. [[K7 s. 2145]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01a-kontrol"><h2>How much water does the kidney retain and how much does the patient drink?</h2>
<p class="intro">The hypothalamus keeps plasma osmolality within a narrow range by regulating water excretion through antidiuretic hormone (ADH) and water intake through thirst. [[K7 s. 2146]]</p>
${yb01aSekil('kontrol','Change the stimulus and observe the effect on water balance','Extracellular osmolality and circulatory filling affect ADH release through different pathways. [[K7 s. 2146]]')}
${yb01aSekil('adhyol_res','Structures that determine ADH release and water reabsorption','First find the hypothalamus and posterior pituitary, then the stretch receptors in the cardiovascular system and the target in the kidney.')}
<ul><li><b>When osmolality rises,</b> sensitive neurones in the hypothalamus lose water and shrink, and ADH is released from the posterior pituitary. [[K7 s. 2146]] Water reabsorption in the collecting tubules increases markedly and plasma osmolality falls towards normal. [[K7 s. 2146]] <a href="#/dersler/fizyoloji/69">Water and electrolyte balance in the kidney</a></li>
<li><b>When osmolality falls,</b> the osmoreceptors swell, ADH release is suppressed, and the water diuresis raises osmolality towards normal. [[K7 s. 2146]] As circulating ADH is metabolised, diuresis peaks at 90–120 minutes. [[K7 s. 2146]] If release is completely suppressed, the kidney can excrete up to 10–20 L of water per day. [[K7 s. 2146]]</li>
<li><b>When wall tension falls,</b> the carotid baroreceptors and the low-pressure receptors in the atrium, venae cavae and pulmonary arteries mediate a reflex increase in ADH. [[K7 s. 2146]] Increased stretch suppresses ADH, while atrial natriuretic peptide (ANP), increased by atrial stretch, promotes renal excretion of sodium and water. [[K7 s. 2146]] Sympathetic activity accompanying pain, emotional stress and hypoxia also increases ADH release. [[K7 s. 2146]]</li>
<li><b>When water intake is needed,</b> rising osmolality stimulates the osmoreceptors in the lateral preoptic area of the hypothalamus, and thirst drives the person to drink water. [[K7 s. 2146]] Hypoosmolality suppresses this drive. [[K7 s. 2146]] Because it is the only mechanism that can increase water intake, thirst is the main defence against hyperosmolality and hypernatraemia. [[K7 s. 2147]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb01a-p1"><h2>Part I · Multiple true–false</h2><p>Assess each statement separately.</p>
<div class="viz"><div data-viz="mtf" data-q="yb01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb01a-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb01a-p2"><h2>Part II · SOE 4 · Intensive care and resuscitation</h2>
<div class="card soe-soru"><h3>Opening question</h3><p>Absorption of excess glycine during transurethral resection of the prostate may be associated with an osmolal gap. [[K7 s. 2145]] In intensive care, how would you assess plasma sodium, osmolality and the respiratory effect of the volume load in this situation?</p></div>
<h3>Answer outline</h3><ol class="iskelet"><li>I interpret plasma sodium together with glucose; in marked hyperglycaemia, sodium may fall. [[K7 s. 2145]]</li><li>I calculate total osmolality from sodium, glucose and BUN and subtract the calculated value from the measured value. [[K7 s. 2145]] A glycine load is an example of particles that do not appear in the calculation. [[K7 s. 2145]]</li><li>I exclude urea from the calculation of effective osmolality and explain tonicity through its effect on cell volume. [[K7 s. 2135]] [[K7 s. 2145]]</li><li>With increased volume, I consider that pulmonary interstitial or alveolar oedema and large effusions may impair gas exchange. [[K7 s. 2132]]</li></ol>
<div class="note"><b>Draw / Explain.</b> Show the initial 25 L of intracellular and 17 L of extracellular water, and compare the final distributions after 2 L of isotonic saline and 2 L of free water. [[K7 s. 2143–2144]]</div>
<h3>Further questions</h3><ul><li>When can measured plasma sodium be low despite a normal sodium concentration in plasma water? [[K7 s. 2145]]</li><li>Which volume receptors affect ADH release? [[K7 s. 2146]]</li><li>Which neurological sequelae may develop if hyponatraemia is corrected too rapidly? [[K7 s. 2132]]</li></ul></section>
<section class="wrap blk ders-sec" id="yb01a-ozet"><h2>Summary</h2><ul class="ozet">
<li>Total sodium is related to extracellular volume, whereas plasma sodium concentration generally reflects the osmolality of body fluids. [[K7 s. 2137]] [[K7 s. 2143]]</li>
<li>Isotonic saline stays in the extracellular space, whereas free water distributes to both spaces, and a hypertonic load draws water out of cells. [[K7 s. 2144]]</li>
<li>For the osmolal gap, compare the measured value with the calculated total osmolality; for cell volume, interpret the effective osmolality. [[K7 s. 2135]] [[K7 s. 2145]]</li>
<li>ADH reduces water excretion, while thirst increases water intake against hyperosmolality. [[K7 s. 2146–2147]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="01a"></div>
<nav class="ders-gec" aria-label="Between lessons"><a href="#/dersler/yogun">← Contents</a><a href="#/dersler/yogun/01b">Next: Hyperosmolality/hypernatraemia and hypoosmolality/hyponatraemia →</a></nav></section>`,
};
